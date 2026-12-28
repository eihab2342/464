<?php

namespace App\Http\Controllers;

use App\Http\Requests\SaveContentRequest;
use App\Models\Content;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\View\View;
use Symfony\Component\HttpFoundation\Response;

class StudioController extends Controller
{
    /** The published content, in the shape the website reads (public/data/site.json). */
    public function site(): JsonResponse
    {
        $site = Content::where('key', 'site')->first()?->published;
        abort_unless($site, 404);
        // The website runs on another domain, so uploaded images need a full address.
        array_walk_recursive($site, function (mixed &$value): void {
            if (is_string($value) && str_starts_with($value, '/storage/')) {
                $value = url($value);
            }
        });

        return response()->json($site);
    }

    /** Footer fields added after the first content was saved; filled in so the editor always shows them. */
    private const FOOTER_DEFAULTS = [
        'about' => ['ar' => '', 'en' => ''],
        'email' => '',
        'tel' => '',
        'social' => ['instagram' => '', 'facebook' => '', 'x' => '', 'linkedin' => '', 'tiktok' => '', 'youtube' => '', 'whatsapp' => ''],
        'privacy' => ['ar' => '', 'en' => ''],
    ];

    public function index(): View
    {
        $content = Content::where('key', 'site')->firstOrFail();

        $draft = $content->draft;
        $draft['company'] += self::FOOTER_DEFAULTS;
        $draft['company']['social'] += self::FOOTER_DEFAULTS['social'];
        $content->draft = $draft;

        return view('cms.studio', ['content' => $content, 'revisions' => DB::table('content_revisions')->where('content_id', $content->id)->latest('id')->limit(20)->get()]);
    }

    public function preview(): Response
    {
        abort_unless(file_exists(public_path('preview/index.html')), 503, 'Preview build is missing. Run: node resources/preview/build.mjs');

        return response(file_get_contents(public_path('preview/index.html')))->header('Cache-Control', 'private, no-store')->header('X-Frame-Options', 'SAMEORIGIN');
    }

    public function save(SaveContentRequest $request): JsonResponse
    {
        $data = $request->validated();
        $version = DB::transaction(function () use ($data, $request) {
            $row = Content::where('key', 'site')->lockForUpdate()->firstOrFail();
            abort_if($row->version !== (int) $data['version'], 409, 'يوجد تعديل أحدث. أعد تحميل المحرر.');
            $this->keepRevision($row, $request, $data['action']);
            $row->draft = $data['draft'];
            $row->version++;
            if ($data['action'] === 'publish') {
                $row->published = $data['draft'];
                $row->published_at = now();
            }
            $row->save();

            return $row->version;
        });

        return response()->json(['version' => $version, 'message' => $data['action'] === 'publish' ? 'تم نشر التعديلات' : 'تم حفظ المسودة']);
    }

    public function restore(Request $request, int $revision): RedirectResponse
    {
        DB::transaction(function () use ($request, $revision) {
            $row = Content::where('key', 'site')->lockForUpdate()->firstOrFail();
            $old = DB::table('content_revisions')->where('content_id', $row->id)->where('id', $revision)->first();
            abort_unless($old, 404);
            $this->keepRevision($row, $request, 'restore');
            $row->update(['draft' => json_decode($old->payload, true), 'version' => $row->version + 1]);
        });

        return redirect()->route('cms.home');
    }

    /** Uploaded images, then the ones shipped with the website. */
    public function media(): JsonResponse
    {
        $root = public_path('preview/projects');
        $shipped = collect(is_dir($root) ? File::allFiles($root) : [])->map(fn ($file) => ['src' => '/projects/'.str_replace('\\', '/', $file->getRelativePathname()), 'name' => $file->getFilename()]);
        $uploaded = DB::table('media')->where('path', 'like', 'media/%')->latest('id')->get()->map(fn ($row) => ['src' => '/storage/'.$row->path, 'name' => $row->name]);

        return response()->json([...$uploaded, ...$shipped, ['src' => '/logo-646.png', 'name' => 'logo-646.png']]);
    }

    public function upload(Request $request): JsonResponse
    {
        $request->validate(['image' => 'required|image|mimes:jpg,jpeg,png,webp,gif|max:10240']);
        $file = $request->file('image');
        $path = $file->store('media', 'public');
        DB::table('media')->insert(['path' => $path, 'name' => $file->getClientOriginalName(), 'mime' => $file->getMimeType(), 'size' => $file->getSize(), 'created_at' => now(), 'updated_at' => now()]);

        return response()->json(['src' => '/storage/'.$path], 201);
    }

    private function keepRevision(Content $row, Request $request, string $action): void
    {
        DB::table('content_revisions')->insert(['content_id' => $row->id, 'user_id' => $request->user()->id, 'payload' => json_encode($row->draft), 'action' => $action, 'created_at' => now(), 'updated_at' => now()]);
    }
}
