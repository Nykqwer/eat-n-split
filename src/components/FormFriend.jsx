import { useState } from "react";
import Button  from "./Button";

export default function FormFriend({ onAddFriend }) {
  const createFriend = () => ({
    id: crypto.randomUUID(),
    name: "",
    image: `https://i.pravatar.cc/48?u=${crypto.randomUUID()}`,
    balance: 0,
  });

  const [friend, setFriend] = useState(createFriend);

  function handleChange(e) {
    const { name, value } = e.target;
    setFriend((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    onAddFriend(friend);

    // 🔁 reset with a NEW random avatar
    setFriend(createFriend());
  }

  return (
    <form className="form-add-friend" onSubmit={handleSubmit}>
      <label>🙍‍♂️Friend name</label>
      <input
        onChange={handleChange}
        type="text"
        name="name"
        value={friend.name}
        required />


      <label>📷 Image URL</label>
      <input
        type="text"
        name="img"
        value={friend.image}
        readOnly />

      <Button>Add</Button>
    </form>
  );
}
