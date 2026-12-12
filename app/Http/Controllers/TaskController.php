<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\Task;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TaskController extends Controller
{
    public function index(Request $request)
    {
        $projects = Project::all(['id', 'name']);
        $projectId = $request->input('project_id', $projects->first()?->id);

        $tasks = $projectId
            ? Task::where('project_id', $projectId)->orderBy('priority')->get()
            : [];

        return Inertia::render('Tasks/Index', [
            'projects' => $projects,
            'tasks' => $tasks,
            'selectedProjectId' => (int) $projectId,
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'project_id' => 'required|exists:projects,id',
            'name' => 'required|string|max:255',
            'priority' => 'required|integer|min:1',
        ]);

        Task::create($data);

        return back();
    }

    public function update(Request $request, Task $task)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'priority' => 'required|integer|min:1',
        ]);
        $task->update($data);
        return back();
    }

    public function destroy(Task $task)
    {
        $task->delete();
        return back();
    }

    public function reorder(Request $request)
    {
        $data = $request->validate([
            'order' => 'required|array',
            'order.*' => 'integer|exists:tasks,id',
        ]);

        foreach ($data['order'] as $index => $taskId) {
            Task::where('id', $taskId)->update(['priority' => $index + 1]);
        }
        return back();
    }
}
