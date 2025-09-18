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

    public function edit(string $id,Request $request)
    {
        
    }
}
