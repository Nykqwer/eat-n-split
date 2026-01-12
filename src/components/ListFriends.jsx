import  Friend  from "./Friend";

export default function ListFriends({ addFriend, curOpen, onCurOpen }) {
  return (
    <ul>
      {addFriend.map(friend => <Friend id={friend.id} key={friend.id} name={friend.name} image={friend.image} balance={friend.balance} curOpen={curOpen} onCurOpen={onCurOpen} />
      )}

    </ul>

  );
}
