<?php

namespace Database\Seeders;

use App\Models\Content;
use Illuminate\Database\Seeder;

class ContentSeeder extends Seeder
{
    /** Start from the content the website ships with. Existing edits are never overwritten. */
    public function run(): void
    {
        $site = json_decode(file_get_contents(base_path('../public/data/site.json')), true, 512, JSON_THROW_ON_ERROR);
        // The file may give one value for both languages; the editor always edits each language.
        $both = fn (mixed $value): array => is_array($value) && array_key_exists('ar', $value) ? $value : ['ar' => $value, 'en' => $value];
        foreach ($site['projects'] as &$project) {
            unset($project['sector']); // not shown on the page
            $project['links'] = array_map($both, $project['links']);
            $project['web']['live'] = $both($project['web']['live']);
            foreach (['web', 'phone'] as $device) {
                $project[$device]['screens'] = $both($project[$device]['screens']);
            }
        }
        Content::firstOrCreate(['key' => 'site'], ['title' => 'محتوى الموقع', 'draft' => $site]);
    }
}
