<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Project;

class ProjectSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $projects = ['Laravel', 'Magento', 'WordPress'];

        foreach ($projects as $project) {
            Project::create(['name' => $project]);
        }
    }
}
