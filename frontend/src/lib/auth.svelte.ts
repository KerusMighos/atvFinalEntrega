import { getApi } from "./api.svelte";
import { browser } from "$app/environment";
import { invalidate } from "$app/navigation";


export type AuthStatus =
    | null
    | {
        username: string;
        role: string;
        authorizationToken: string;
    }

let authStatus: AuthStatus;

export function getAuthStatus() {

    if (!authStatus) {
        authStatus = browser ? JSON.parse(localStorage.getItem("authStatus") || 'null') : null;

    }

    return authStatus;
}

export const updateAuthStatus = async (value: AuthStatus) => {
    if (browser) {
        if (value) {
            localStorage.setItem("authStatus", JSON.stringify(value));
        } else {
            localStorage.removeItem("authStatus");
        }

    }
    authStatus = value;

    await invalidate("auth:status");
};



export async function login(username: string, password: string): Promise<AuthResult> {

    console.log("Tentando logar com usuário:", username);

    const response = await getApi().api.login.post({
        nome: username,
        password: password,
    });

    if (response.error) {

        let erro: string;

        switch (response.error.status) {
            case 401:
                erro = "Usuário ou senha inválidos.";
                break;
            default:
                erro = "Erro desconhecido.";
        }

        console.log("Erro ao autenticar usuário:", erro);

        return { result: "error", message: erro };
    }

    console.log("Usuário autenticado:", response.data);

    updateAuthStatus({
        username: response.data.username,
        role: response.data.role,
        authorizationToken: response.data.sessionToken,
    });

    return { result: "ok" };
}


type AuthResult =
    | { result: "ok" }
    | { result: "error", message: string }

export async function cadastrar(nome: string, password: string): Promise<AuthResult> {

    const response = await getApi().api.register.post({
        nome: nome,
        password: password,
    });

    if (response.error) {

        let erro: string;

        switch (response.error.status) {
            case 409:
                erro = response.error.value;
                break;
            default:
                erro = "Erro desconhecido.";
        }
        return { result: "error", message: erro };
    }

    console.log("Novo usuário registrado:", response.data);


    await updateAuthStatus({
        username: nome,
        role: response.data.role,
        authorizationToken: response.data.sessionToken,
    });

    return { result: "ok" };

}

export async function logout() {

    console.log("Fazendo logout...");


    await getApi().api.logout.post();

    await updateAuthStatus(null);

}




