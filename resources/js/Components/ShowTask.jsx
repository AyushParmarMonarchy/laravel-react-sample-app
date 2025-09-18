import Compeleted from "@/Components/compeleted";
import Pending from "@/Components/pending";
import SecondaryButton from "./SecondaryButton";

export default function ShowTask({ task, closeModel}) {
    return (
        <>
            <ul>
                <li className="data-view border-b-2">
                    <label> Task Id</label> {task.id}
                </li>
                <li className="data-view border-b-2">
                    <label> Task Title</label> {task.title}
                </li>
                <li className="data-view border-b-2">
                    <label> Status</label> 
                    {task.is_completed ? <Compeleted text="Completed" /> : <Pending text="Pending" />}
                </li>
            </ul>

            <div className="data-head">
                <label> Description </label>
            </div>
            <textarea
                className="w-full h-[200px] px-3 py-2 border border-grey-300 rounded-md text-sm bg-transparent text-white"
                disabled
                value={task.description}
            />
            <div className="close-btn">
                < SecondaryButton type="button" onClick={closeModel} >Close</SecondaryButton>
            </div>
        </>
    );
}
