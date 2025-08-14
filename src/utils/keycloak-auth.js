import keycloak from "./keycloak";

const handleLogout = () => {
    keycloak.logout({
        redirectUri: "http://localhost:5173/",
    })
}






export default handleLogout;
