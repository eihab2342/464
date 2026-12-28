<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class SaveContentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /** The shape of the website's public/data/site.json. Fields not listed here are dropped. */
    public function rules(): array
    {
        $image = ['string', 'max:2048', 'regex:~^(?:/(?!/)[\w\-./]+|https?://\S+)$~'];
        $project = 'draft.projects.*';
        $rules = [
            'action' => 'required|in:save,publish',
            'version' => 'required|integer',
            'draft' => 'required|array',
            'draft.company.logo' => ['required', ...$image],
            'draft.company.email' => 'present|string|email|max:255',
            'draft.company.tel' => 'present|string|max:40',
            'draft.projects' => 'present|array|max:20',
            "$project.slug" => ['required', 'string', 'max:120', 'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/', 'distinct'],
            "$project.logo" => ['required', ...$image],
            "$project.icon" => ['present', ...$image],
            "$project.color" => ['required', 'regex:/^#[0-9a-f]{6}$/i'],
            "$project.features" => 'present|array|max:12',
            "$project.web.pan" => 'required|boolean',
        ];
        foreach (['ar', 'en'] as $lang) {
            $rules += [
                "draft.company.name.$lang" => 'required|string|max:255',
                "draft.company.city.$lang" => 'present|string|max:255',
                "draft.company.about.$lang" => 'present|string|max:1000',
                "draft.company.privacy.$lang" => 'present|string|max:20000',
                "draft.hero.title.$lang" => 'required|array|max:5',
                "draft.hero.title.$lang.*" => 'required|string|max:255',
                "draft.hero.text.$lang" => 'present|string|max:1000',
                "$project.name.$lang" => 'required|string|max:255',
                "$project.tagline.$lang" => 'present|string|max:500',
                "$project.about.$lang" => 'present|string|max:3000',
                "$project.features.*.title.$lang" => 'required|string|max:255',
                "$project.features.*.text.$lang" => 'present|string|max:1000',
                "$project.web.live.$lang" => 'required|boolean',
                "$project.phone.label.$lang" => 'present|string|max:60',
            ];
            foreach (['appStore', 'googlePlay', 'website'] as $link) {
                $rules["$project.links.$link.$lang"] = 'present|string|max:2048|url:http,https';
            }
            foreach (['web', 'phone'] as $device) {
                $rules["$project.$device.screens.$lang"] = 'present|array|max:20';
                $rules["$project.$device.screens.$lang.*"] = ['required', ...$image];
            }
        }
        foreach (['instagram', 'facebook', 'x', 'linkedin', 'tiktok', 'youtube', 'whatsapp'] as $network) {
            $rules["draft.company.social.$network"] = 'present|string|max:2048|url:http,https';
        }

        return $rules;
    }
}
