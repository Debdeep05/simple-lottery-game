import { useState } from "react";
import { genTicket,digitSum } from "./helper";
import Ticket from "./Ticket";

export default function LoterryGame({n= 3, winCondition}){
    let[tickets, setTickets] = useState(genTicket(n));
    let isWinning = winCondition(tickets);

    let buyTicket = () =>{
      setTickets(genTicket(n));
    }

   return (
  <div className="lottery-container">
    <h2>🎰 Lottery Game</h2>
    <Ticket ticket={tickets} />
    <h4>If your sum of ticket digits reaches 15, You Win!</h4>
    <button onClick={buyTicket}>Generate Ticket</button>
    {isWinning && <h3 className="win-message">🎉 Congrats! You Won!</h3>}
  </div>
);

}