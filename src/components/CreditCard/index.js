// Write your code here
import {useState} from 'react'
import {
  MainContainer,
  CardContainer,
  Card,
  CardNumberText,
  HolderHeading,
  HolderNameText,
  InputContainer,
  InputField,
  Heading,
  PaymentHeading,
} from './styledComponents'

const CreditCard = () => {
  const [cardNumber, setCardNumber] = useState('')
  const [cardholderName, setCardholderName] = useState('')

  return (
    <MainContainer>
      <Heading>CREDIT CARD</Heading>
      <CardContainer data-testid="creditCard">
        <Card>
          <CardNumberText>{cardNumber}</CardNumberText>
          <HolderHeading>CARDHOLDER NAME</HolderHeading>
          <HolderNameText>{cardholderName}</HolderNameText>
        </Card>
      </CardContainer>
      <PaymentHeading>Payment Method</PaymentHeading>
      <InputContainer>
        <InputField
          type="text"
          placeholder="Card Number"
          value={cardNumber}
          onChange={e => setCardNumber(e.target.value)}
        />
        <InputField
          type="text"
          placeholder="Cardholder Name"
          value={cardholderName}
          onChange={e => setCardholderName(e.target.value)}
        />
      </InputContainer>
    </MainContainer>
  )
}
export default CreditCard
