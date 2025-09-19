import AddButton from "./AddButton.jsx";
import InputLabel from "./InputLabel.jsx";
import InputError from "./InputError.jsx";
import TextInput from "./TextInput.jsx";
import TextareaInput from "./TextareaInput.jsx";
import SecondaryButton from "./SecondaryButton.jsx";

export default function TaskOperation({closeModel, addTask, data, setData, errors, processing, heading, btnText}) {
    return (
        <>
            <form onSubmit={addTask} >
                <h2>{heading}</h2>
                <div className="input-filed">
                    <InputLabel htmlFor = "title" value="Title" />
                    <div className="inputError">
                        <TextInput 
                            id="title"
                            type="text"
                            name="title"
                            value={data.title}
                            onChange={(e) => setData("title",e.target.value)}
                            isFocused
                            placeholder="Enter Task Title"
                        />
                        <InputError message={errors.title} className="text-end"/>                                
                    </div>
                </div>

                <div className="input-filed">
                    <InputLabel htmlFor = "description" value="Description" />
                    <div className="inputError">
                        <TextareaInput 
                            id="description"
                            name="description"
                            value={data.description}
                            onChange={(e) => setData("description",e.target.value)}
                            isFocused
                            placeholder="Enter Task Description"
                        />
                        <InputError message={errors.description} className="text-end"/>
                    </div>
                </div>
                <div className="closeModelBtn">
                    <SecondaryButton type="button" onClick={closeModel}>Close</SecondaryButton>
                    <AddButton type = "submit" disabled={processing} > {processing ? `${btnText}ing...` :` ${btnText}` } </AddButton>
                </div>
            </form>
        </>
    );
}