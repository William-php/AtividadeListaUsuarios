import {useState} from "react";
import CreateUser from "./views/components/CreateUser";
import UsersList from "./views/components/UsersList";
//App - componente principal, é pai do CreateUser e UsersList
const App = () => {
  const [users, setUsers] = useState([]); //Estados para manipularem a lista de usuários
  const generateId = (user, id) => { //função genérica para gerar um 'id' ficticío para esses usuários
    user.id = id + 1;
    return user;
  }
  const addUser = (user) => {
    // setUsers -> gerencia a lista 'array' de usuários
    setUsers((prevUsers) => { 
      /*essa callback aqui dentro faz o seguinte, primeiro ela pega um parâmetro que é o estado atual da lista de usuários 'array',
        depois disso, essa bagaça cria um novo usuário com a função generateId()
        e retorna um array com todos os dados do array antigo 'users' + o novo usuário, tipo:
        ["breno", "godSamuel"], aí quero adicionar 'Alessandro'
        então ele retornar para setUser ['breno','godSamuel', 'alessandro'], mas pq eu faço uma callback ?
        pra que quando eu recarregar esse component o estado só atualize quando essa callback estiver na pilha principal execute e o estado seja atualizado com o valor novo;
        **e é mais seguro assim**
      */
      
      const newUser = generateId(user, users.length); //recebe o 'novo usuário' com id já setado
      return [...prevUsers, newUser];
    });    
  }
  return (
    <>
      <CreateUser fnAddUser={addUser}/> {/*chamo o fiote CreateUser passando a função para ele, pega visão: o essa função recebe o parâmetro lá no component filho e é executado lá*/} 
      <UsersList users={users}/>{/*sempre que disparar setUsers, isso tudo vai ser recarregado, e vai jogar a lista de usuários atualizado lá pro meu fiote UserList*/}
    </>
  )
}

export default App;
