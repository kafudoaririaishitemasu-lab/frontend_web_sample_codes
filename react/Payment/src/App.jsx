import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button from './component/Button'
import NavBar from './component/NavBar'
import Form from './component/Form'
import Payment from './component/Payment'

function App() {
  const formRequirements = [
    { name: 'amount', label: 'Amount', placeholder: 'Enter amount', required: true },
    // { name: 'email', label: 'Email', type: 'email', placeholder: 'Enter your email', required: true },
    // { name: 'password', label: 'Password', type: 'password', placeholder: 'Enter your password', required: true },
    // { name: 'age', label: 'Age', type: 'number', placeholder: 'Enter your age' },
  ];
  const [paymentInitiated, setPaymentInitiated] = useState(false);

  const handlePayment = () => {
    setPaymentInitiated(true);  
    console.log("efew");
  };

  return (
    <>
      <NavBar
        home="Home"
        service="service"
        about="about"
        contact="contact"
      />
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <div>
        <h1>Dynamic Form Example</h1>
        <Form 
        requirements={formRequirements}
        buttonText={"Pay"}
        onPressed={handlePayment}
         />
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <div>
            <button onClick={handlePayment}>Pay</button>
            {paymentInitiated && <p>Payment has been initiated</p>}
        </div>
    </>
  )
}

export default App
