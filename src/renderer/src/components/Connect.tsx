import { useState } from "react";
import { auth } from "../api";
import Corners from "./Corners";
import foolSeal from "../assets/fool-seal.png";

export default function Connect() {
  const [busy, setBusy] = useState(false);
  const connect = async () => {
    setBusy(true);
    try {
      await auth.login();
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="elo-connect">
      <Corners />
      <div className="elo-drag" />
      <img className="elo-connect-seal" src={foolSeal} alt="" />
      <div className="elo-connect-title">Espelho do Louco</div>
      <div className="elo-connect-sub">o senhor precisa se revelar</div>
      <button className="elo-connect-btn" onClick={connect} disabled={busy}>
        {busy ? "aguardando o rito…" : "Conectar Spotify"}
      </button>
    </div>
  );
}
