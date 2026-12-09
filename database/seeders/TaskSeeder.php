<?php

namespace Database\Seeders;

use App\Models\Project;
use App\Models\Task;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TaskSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $tasksByProject = [
            'Laravel' => [
                'Multi-tenant role & permission API',
                'Asynchronous CSV importer with progress tracking',
                'Implement Tailwind UI',
                'Write content for About page',
                'Cross-browser testing',
            ],
            'Magento' => [
                'Add React Native t',
                'Build authentication flow',
                'Product price & stock interceptor (Plugin)',
                'Add push notifications',
            ],
            'WordPress' => [
                'WooCommerce custom payment or shipping hook',
                'Create social media assets',
                'Schedule launch email',
            ],
        ];

        foreach ($tasksByProject as $projectName => $tasks) {
            $project = Project::where('name', $projectName)->first();

            if (! $project) {
                continue;
            }

            foreach ($tasks as $index => $taskName) {
                Task::create([
                    'project_id' => $project->id,
                    'name' => $taskName,
                    'priority' => $index + 1,
                ]);
            }
        }
    }
    }
}
