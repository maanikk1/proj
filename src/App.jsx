import React from "react"
import { v4 as uuidv4 } from 'uuid'
export default function App(){
    const [note,setNote] = React.useState(()=>{
        const saved = localStorage.getItem("note")
        return saved?JSON.parse(saved):[{
            id:uuidv4(),
            content:"wdw",
            disabled:false}]
    })
    //const [disabled,setDisabled] = React.useState(false)

    React.useEffect(() => {
        localStorage.setItem("note", JSON.stringify(note));
    }, [note]);
    
    //help
    function save(e,id){
        if(e.key==="Enter"){
            setNote(prev=>prev.map((item)=>item.id===id?{...item,content:e.target.value,disabled:true}:item))

        }
    }

    const list=note.map((el)=>{
        return(
            <div key={el.id} id={el.id}>
                <label htmlFor={el.id}></label>
                <input 
                    disabled={el.disabled} 
                    onKeyDown={(e)=>save(e,el.id)} 
                    defaultValue={el.content} 
                    type="text" 
                    name="text" 
                    id={el.id} 
                />
                <button id={el.id} onClick={()=>delete1(el.id)}>delete</button>
            </div>
        )
    })

    function add(){
        setNote(prev=>[...prev,{id:uuidv4(),content:"",disabled:false}])
    }
    function delete1(id){
        setNote(prev=>prev.filter((item)=>item.id!==id))
    }

    return(
        <div>
            <>{list}</>

            
            <button onClick={add}>Add</button>
        </div>
    )
}