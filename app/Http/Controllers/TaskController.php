<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

use App\Models\task ;

class TaskController extends Controller
{
    public function show() 
    {
        $task = Task::orderBy('id','desc')->get();

        foreach ($task as $tasks) {
            $tasks->created_date = $tasks->created_at->format('d-m-Y H:i');
            $tasks->updated_date = $tasks->updated_at->format('d-m-Y H:i');
        }
        return Inertia::render('Task',[
            'tasks' => $task ,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'description' => 'required',
        ]);
        $task = Task::create([
            'title' => $request->title,
            'description' => $request->description
        ]);

       return redirect()->back();
    }

    public function edit(Request $request,string $id)
    {
        $request->validate([
            'title' => 'required',
            'description' => 'required',
        ]);

        $task = Task::findOrFail($id);

        $task->title = $request->title;
        $task->description = $request->description;
        $task->save();

        return redirect()->back();
    }

    public function delete(string $id)
    {
        $task = Task::findOrFail($id);
        $task->delete();

        return redirect()->back();
    }

    public function statusUpdate(string $id)
    {
        $task = Task::findOrFail($id);
        if ($task->is_completed === 0) {
            $task->is_completed = 1;
        } else {
            $task->is_completed = 0;
        }
        $task->save();

        return redirect()->back();
    }
}
