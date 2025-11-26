import { useState } from "react";

const CreateUser = ({fnAddUser}) => {
    const [formUser, setFormUser] = useState({}); //gerencia o objeto do formulário
    //essa função eu fiz só pra não da o submit e resetar a página e disparar a função que vem do papis App
    const returnUserToDad = (e) => {
        e.preventDefault();
        fnAddUser(formUser); //Isso aqui é a função addUser lá do papiApp, faz aquela coisa que tá lá, viu ?
    }
    return (
        <form onSubmit={returnUserToDad}> {/*Quando disparar o evento de submit, ele faz isso*/}
            <label>Name: </label>
            <input 
                type="text" 
                id="name" 
                name="name"
                onChange={(e) => { //Esse onChange é só pra catar o valor do campo
                    setFormUser((prevFormUser) => ({
                        ...prevFormUser, 
                        name: e.target.value}
                    ));
                }}    
            />
            <br/>
            <br/>
            <label>Email: </label>
            <input 
                type="email"
                id="email"
                name="email"
                onChange={(e) => { //Esse onChange é só pra catar o valor do campo
                    setFormUser((prevFormUser) => ({
                        ...prevFormUser, 
                        email: e.target.value}
                    ));
                }}
            />
            <br/>
            <br/>
            <button>Save</button>
        </form>
    );
}

export default CreateUser;