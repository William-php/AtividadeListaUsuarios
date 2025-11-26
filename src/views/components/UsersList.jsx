const UsersList = ({users}) => {
    return (
        !users.length ? //esse users é a lista de usuários que papis App me manda
        <h5>Not exists an user...</h5> :
        <ul>
            {users.map((user) => (
                <li key={user.id}>{user.name} | {user.email}</li>
                //pesquisem o que é um map!!!
            ))}
        </ul>

    );
}
export default UsersList;