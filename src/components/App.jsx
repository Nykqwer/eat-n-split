import { useState } from "react";
import  ListFriends  from "./ListFriends";
import  FormFriend  from "./FormFriend";
import  Button  from "./Button";
import  Bill  from "./Bill";


export default function App(){

  const [addFriend, setAddFriend] = useState([
      {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
  ]);

  const [isOpen, setIsOpen] = useState(false);
  const [curOpen, setCurOpen] = useState(null);

 

  function handleAddFriend(newFriend){
    setAddFriend(prev => [...prev, newFriend])
  }

  
  return(
    <div className="app">
      <div className="sidebar">
      <ListFriends addFriend={addFriend}  onCurOpen={setCurOpen} curOpen={curOpen} />
      {isOpen &&
      <FormFriend onAddFriend={handleAddFriend} />
       }
      <Button onClick={()=> setIsOpen(prev => !prev)}>{isOpen ? "Close" : "Add Friend"}</Button> 
   
         

      </div>
      { curOpen &&  <Bill addFriend={addFriend} curOpen={curOpen} onAddFriend={setAddFriend} />}
      
        
    </div>
  )
}




