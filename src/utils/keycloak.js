import Keycloak from "keycloak-js";

const keycloak = new Keycloak({

    url: "https://hub.keycloak.com",
    realm: "react-app-admin",
    clientId: "react-app-hub",
})

 export const getusername = () => keycloak.tokenParsed?.preferred_username;


export default keycloak;