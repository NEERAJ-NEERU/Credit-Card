// Style your elements here
import styled from 'styled-components'
export const MainContainer = styled.div`
   display: flex;
   flex-direction: column;
   align-items: center;
   font-family: 'Roboto';
   padding: 20px;
`
export const Heading = styled.h1`
   color: #3b4b69;
   font-size: 28px;

`

export const PaymentHeading = styled.h1`
   color: #3b4b69;
   font-size: 24px;
   margin-top: 30px;
`

export const CardContainer = styled.div`
   width: 350px;
   height: 200px;
   background-image:url('https://assets.ccbp.in/frontend/hooks/credit-card-bg.png);
   background-size: cover;
   background-position: center;
   border-radius: 15p;
   padding: 20px;
   margin-top: 20px;
`
export const Card = styled.div`
     display: flex;
     flex-direction: column;
`


export const CardNumberText = styled.p`
   font-size: 22px;
   color: #ffffff;
   margin-bottom: 25px;
`
export const HolderHeading = styled.p`
    font-size: 12px;
    color: #d3d9eD;
    letter-spacing: 1px;
`

export const HolderNameText= styled.p`
    font-size: 18px;
    color: #ffffff;
    margin-top: 5px;
    word-wrap: break-word;
`
export const InputContainer = styled.div`
   display: flex;
   flex-direction: column;
   margin-top: 20px;
   width: 280px;
   gap: 15px;
`
export const InputField = styled.input`
  border: 1px solid #c3cad9;
  padding: 10px;
  border-radius: 6px;
  font-size: 14px;
  outline: none;
  width: 100%;
`