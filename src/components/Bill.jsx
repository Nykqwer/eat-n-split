import  {useState}  from "react";
import  Button  from "./Button";

export default function Bill({ addFriend, curOpen, onAddFriend }) {
  const [bill, setBill] = useState({
    bill: 0,
    me: 0,
    paying: "You",
    owes: 0,
  });

  function handleChange(e) {
    const { name, value } = e.target;

    const parsedValue = name === "bill" || name === "me" ? Number(value) : value;
    setBill(prev => {
      const updatedBill = {
        ...prev,
        [name]: parsedValue,
      };

      return {
        ...updatedBill,
        owes: updatedBill.bill - updatedBill.me,
      };
    });
  }


  function handleSubmit(e) {
    e.preventDefault();

    onAddFriend(prev => prev.map(friend => {
      if (friend.id !== curOpen) return friend;

      let newBalance = friend.balance;

      if (bill.paying === "You") {
        newBalance += bill.owes;
      } else {
        newBalance -= bill.owes;
      }

      return {
        ...friend,
        balance: newBalance,
      };
    })
    );
  }

  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2>🍕 Eat and Split</h2>

      <label>💰 Bill value</label>
      <input
        type="number"
        name="bill"
        value={bill.bill}
        onChange={handleChange} />

      <label>🕵️‍♀️ Your Expense</label>
      <input
        type="number"
        name="me"
        value={bill.me}
        onChange={handleChange} />

      <label>👨‍👩‍👧‍👦 Your friend Expense</label>
      <input
        type="number"
        value={bill.owes}
        disabled />
      <label>🤑 Who's paying the bill?</label>
      {addFriend.map(friend => friend.id === curOpen &&
        <select key={friend.id} name="paying" value={bill.paying} onChange={handleChange}>
          <option value="You">You</option>
          <option value={friend.name}>{friend.name}</option>
        </select>
      )}
      <Button className="button">Split bill</Button>
    </form>
  );
}
