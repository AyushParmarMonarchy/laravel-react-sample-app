import React, { useState } from "react";
import { Head, useForm, usePage } from "@inertiajs/react";
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Navigation from "@/Components/Navigation";
import Compeleted from "@/Components/compeleted";
import Pending from "@/Components/pending";
import Table from "@/Components/Table";
import TaskHeader from "@/Components/TaskHeader";
import Modal from '@/Components/Modal';
import ShowTask from "@/Components/ShowTask";
import TaskOperation from "@/Components/TaskOperation";


function Task() {
    const { tasks, auth } = usePage().props;
    const [selectedTask, setSelectedTask] = useState(null);
    const [onClose, setOnClose] = useState(false);
    const [onCloseEdit, setOnCloseEdit] = useState(false);
    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
        clearErrors
    } = useForm({
        title: "",
        description: "",
    })

    const tableHeaders = [
        { label: 'Title', index: 'title' },
        { label: 'Description', index: 'description' },
        { 
            label: 'Status', 
            index: 'is_completed', 
            callback: (value) => value ? <Compeleted text="Completed" /> : <Pending text="Pending" />
        },
        { label: 'Created Date', index: 'created_date'},
        { label: 'Updated Date', index: 'updated_date'},
    ];

    const closeModel = () => {
        setOnClose(false);
        setSelectedTask(null);
    }

    const closeModelEdit = () => {
        setOnCloseEdit(false);
        setSelectedTask(null);
        clearErrors();
        reset();
    }

    function showTask(row) {
        setSelectedTask(row);
        setOnClose(true);
    }

    const UpdateTask = (e) => {
        e.preventDefault();
        post(route('edit.task',`${data.id}`),{
            onSuccess: () => {
                reset();
                setOnCloseEdit(false);
            }
        })
    }   

    const DeleteTask = (id) => {
        if(window.confirm('Are you sure want to delete task...'))
        {
            post(route('delete.task',`${id}`),{
                onSuccess: () => {
                    alert('Delete Task..');
                }
            })
        }
    }

    const changeStatus = (id) => {
        post(route('status.update',`${id}`))
    }

    function EditTask(row) {
        setData(row);
        setOnCloseEdit(true);        
    }

    return (
        <AuthenticatedLayout 
            user={auth.user}
            header={<h2 className="font-semibold text-xl headerText leading-tight">Tasks</h2>}
        >
            <Head title="Tasks" />
            {/* <Navigation /> */}
            <div className="container mx-auto p-5">
                <TaskHeader />
                <Table 
                    tableHeaders={tableHeaders} 
                    tableData={tasks} 
                    onView={(row) => showTask(row)}
                    onEdit={(row) => EditTask(row)}
                    onDelete={(id) => DeleteTask(id)}
                    changeStatus={(id) => changeStatus(id)}
                />
                <Modal show={onClose} onClose={closeModel}  className="formModal">
                    {selectedTask && (
                        <div className="formContent">
                            <ShowTask task={selectedTask} closeModel={closeModel}/>                             
                        </div>
                    )}
                </Modal>

                <Modal show={onCloseEdit} onClose={closeModelEdit} className="formModal">
                    {data && (
                        <div className="formContent">
                            <TaskOperation 
                                closeModel={closeModelEdit}
                                addTask={UpdateTask}
                                data={data}
                                setData={setData}
                                errors={errors}
                                processing={processing}
                                heading="Update Task"
                                btnText="Update"
                            />
                        </div>
                    )}
                </Modal>             
            </div>
        </AuthenticatedLayout>
    );
}

export default Task;
