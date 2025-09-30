import { getAuthStatus } from "$lib/auth.svelte";
import type { LayoutLoad } from "./$types";



export const load: LayoutLoad = async ({ depends }) => {

    depends("auth:status");

     console.log("Carregando layout com status de autenticação:", getAuthStatus());

    return { authStatus: getAuthStatus() };
}