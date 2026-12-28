<?php

namespace Tests\Feature;

use App\Models\Content;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

class StudioTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    private function site(): Content
    {
        return Content::where('key', 'site')->firstOrFail();
    }

    private function send(array $draft, int $version = 1, string $action = 'save'): TestResponse
    {
        return $this->postJson('/admin/studio/save', compact('draft', 'version', 'action'));
    }

    public function test_guests_cannot_read_or_write(): void
    {
        $this->get('/admin')->assertRedirect('/login');
        $this->get('/admin/preview')->assertRedirect('/login');
        $this->getJson('/admin/media')->assertUnauthorized();
        $this->postJson('/admin/media')->assertUnauthorized();
        $this->postJson('/admin/restore/1')->assertUnauthorized();
        $this->send([])->assertUnauthorized();
    }

    public function test_admin_can_login_and_logout(): void
    {
        $user = User::factory()->create();
        $this->post('/login', ['email' => $user->email, 'password' => 'password'])->assertRedirect('/admin');
        $this->get('/admin')->assertOk()->assertSee('id="preview"', false)->assertSee('ard-w-talab-qatar');
        $this->post('/admin/logout')->assertRedirect('/login');
        $this->assertGuest();
    }

    public function test_the_seeded_site_publishes_unchanged_and_drafts_stay_private(): void
    {
        $this->actingAs(User::factory()->create());
        $draft = $this->site()->draft;
        $this->getJson('/api/site')->assertNotFound();
        $this->send($draft, 1, 'publish')->assertOk()->assertJsonPath('version', 2);
        $this->getJson('/api/site', ['Origin' => 'https://example.com'])->assertOk()->assertExactJson($draft)->assertHeader('Access-Control-Allow-Origin', '*');

        $draft['hero']['text']['en'] = '';
        $draft['company']['logo'] = '/storage/media/new.png';
        $this->send($draft, 2)->assertOk();
        $this->assertSame('', $this->site()->draft['hero']['text']['en']);
        $this->getJson('/api/site')->assertJsonPath('company.logo', '/logo-646.png');
        $this->send($draft, 3, 'publish')->assertOk();
        $this->getJson('/api/site')->assertJsonPath('company.logo', url('/storage/media/new.png'));
    }

    public function test_an_old_version_cannot_overwrite_newer_edits(): void
    {
        $this->actingAs(User::factory()->create());
        $this->send($this->site()->draft, 9)->assertConflict();
        $this->assertSame(1, $this->site()->version);
    }

    public function test_content_that_would_break_the_site_is_rejected(): void
    {
        $this->actingAs(User::factory()->create());
        $bad = ['projects.0.slug' => 'Bad Slug', 'projects.1.slug' => 'ard-w-talab-qatar', 'projects.0.color' => 'red', 'projects.0.name.en' => '', 'projects.0.links.website.ar' => 'javascript:alert(1)', 'projects.0.logo' => 'javascript:alert(1)', 'projects.0.web.screens.ar' => null, 'hero.title.ar' => ['']];
        foreach ($bad as $path => $value) {
            $draft = $this->site()->draft;
            data_set($draft, $path, $value);
            $this->send($draft)->assertUnprocessable();
        }
        $this->assertSame(1, $this->site()->version);
    }

    public function test_restoring_brings_back_the_draft_only(): void
    {
        $this->actingAs(User::factory()->create());
        $edited = $this->site()->draft;
        array_shift($edited['projects']);
        $this->send($edited, 1, 'publish')->assertOk();
        $this->post('/admin/restore/'.DB::table('content_revisions')->value('id'))->assertRedirect('/admin');
        $this->assertCount(2, $this->site()->draft['projects']);
        $this->assertCount(1, $this->site()->published['projects']);
        $this->post('/admin/restore/999')->assertNotFound();
    }

    public function test_seeding_again_keeps_edits(): void
    {
        $this->site()->update(['draft' => ['mine' => true]]);
        $this->seed();
        $this->assertSame(['mine' => true], $this->site()->draft);
    }

    public function test_media_only_accepts_images(): void
    {
        Storage::fake('public');
        $this->actingAs(User::factory()->create());
        $this->postJson('/admin/media', ['image' => UploadedFile::fake()->create('bad.php', 1, 'text/plain')])->assertUnprocessable();
        $src = $this->postJson('/admin/media', ['image' => UploadedFile::fake()->image('logo.png')])->assertCreated()->json('src');
        $this->getJson('/admin/media')->assertOk()->assertJsonFragment(['src' => $src, 'name' => 'logo.png']);
    }

    public function test_footer_fields_save_and_reject_bad_social_links(): void
    {
        $this->actingAs(User::factory()->create());
        $draft = $this->site()->draft;
        $draft['company']['about'] = ['ar' => 'عن الشركة', 'en' => 'About us'];
        $draft['company']['email'] = 'hi@646.qa';
        $draft['company']['social']['instagram'] = 'https://instagram.com/646';

        $draft['company']['social']['facebook'] = 'not-a-url';
        $this->send($draft, action: 'publish')->assertStatus(422)->assertJsonValidationErrors(['draft.company.social.facebook']);

        $draft['company']['social']['facebook'] = '';
        $this->send($draft, action: 'publish')->assertOk();
        $this->assertSame('https://instagram.com/646', $this->site()->published['company']['social']['instagram']);
    }

    public function test_editor_fills_missing_footer_fields_for_old_content(): void
    {
        $this->actingAs(User::factory()->create());
        $row = $this->site();
        $row->update(['draft' => ['company' => ['name' => ['ar' => 'x', 'en' => 'x'], 'logo' => '/logo-646.png'], 'projects' => []]]);

        $this->get('/admin')->assertOk()->assertSee('"social":{"instagram"', false)->assertSee('"privacy"', false);
    }

    public function test_setup_needs_the_token_and_then_creates_an_admin(): void
    {
        config(['app.setup_hash' => hash('sha256', 'secret-token')]);

        $this->postJson('/api/setup', ['email' => 'me@646.qa', 'password' => 'a-strong-password'])->assertNotFound();
        $this->postJson('/api/setup', ['token' => 'wrong', 'email' => 'me@646.qa', 'password' => 'a-strong-password'])->assertNotFound();
        $this->postJson('/api/setup', ['token' => 'secret-token', 'password' => 'short'])->assertUnprocessable();

        $this->postJson('/api/setup', ['token' => 'secret-token', 'email' => 'me@646.qa', 'password' => 'a-strong-password'])->assertOk()->assertJson(['ok' => true, 'email' => 'me@646.qa']);
        $this->assertTrue(auth()->attempt(['email' => 'me@646.qa', 'password' => 'a-strong-password']));
    }
}
