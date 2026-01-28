import { useCart } from "../context/CartContext";
import DeleteIcon from "@mui/icons-material/Delete";

export default function Panier() {
  const { cart, removeFromCart, totalCommande } = useCart();

  return (
    <>
      {cart.map((p, index) => (
        <div key={index}>
          {p.nomprod} | {p.quantite} | {p.prix} | {p.Totalligne}
          <button onClick={() => removeFromCart(index)}>
            <DeleteIcon />
          </button>
        </div>
      ))}

      <h3>Total : {totalCommande}</h3>
    </>
  );
}
