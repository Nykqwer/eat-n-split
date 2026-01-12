
import Button from "./Button";

export default function Friend({ id, name, image, balance, curOpen, onCurOpen }) {
  const isOpen = id === curOpen;

  function handleToggle() {
    onCurOpen(isOpen ? null : id);
  }

  return (
    <li>
      <h3>{name}</h3>
      <img src={image} alt={name} />
      <p
        style={{
          color: balance > 0 ? "green"
            : balance === 0 ? ""
              : "red"
        }}>{balance === 0 ? `You and ${name} are even`
          : balance < 0 ? `You owes ${name} ${Math.abs(balance)}$`
            : balance > 0 ? `${name} owes you  ${balance}$`
              : null}</p>

      <Button className="button" onClick={handleToggle}>{isOpen ? "Close" : "Select"}</Button>

    </li>

  );
}
