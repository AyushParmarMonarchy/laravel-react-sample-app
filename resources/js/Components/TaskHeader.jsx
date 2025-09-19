import React, { useState } from "react";
import Modal from '@/Components/Modal';
import { useForm } from "@inertiajs/react";
import SecondaryButton from "./SecondaryButton.jsx";
import TaskOperation from "./TaskOperation.jsx";


export default function TaskHeader() {

    const [onClose, setOnClose] = useState(false);
    const {data, setData, post, processing, errors, reset, clearErrors} = useForm({
        title: "",
        description: "",
    })


    const trueOnClose = () => {
        setOnClose(true);
    }

    const closeModel = () => {
        setOnClose(false);
        clearErrors();
        reset();
    }

    const addTask = (e) => {
        e.preventDefault(); 

        post(route('add.task'), {
            onSuccess: () => {
                reset();
                setOnClose(false);
            },
        });
    };

    
    return (        
        <div className="taskHeader">
            <div className="headerText text-2xl ">Actions</div>
            <div >
                <SecondaryButton type="button" onClick={trueOnClose}>Add</SecondaryButton>
            </div>
            <Modal show={onClose} onClose={closeModel} className="formModal">
                <div className="formContent">
                    <TaskOperation 
                        closeModel={closeModel}
                        addTask={addTask}
                        data={data}
                        setData={setData}
                        errors={errors}
                        processing={processing}
                        heading="Add Task"
                        btnText="Add"
                    />
                </div>
            </Modal>
        </div>
    );
}