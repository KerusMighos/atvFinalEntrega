import { getApi } from "$lib/api.svelte";
import type { PageLoad } from "./$types";
import type { RecursoInfo } from "@backend/http/RecursoEndpoints";

type Result =
    | { result: "success"; recurso: RecursoInfo }
    | { result: "error"; erro: string }



export const load: PageLoad = async ({ params }): Promise<{result: Result}> => {

    const response = await getApi().api.recurso({ id: params.id }).get()

    if (response.error) {

        console.error(response.error)
        return { result: { result: "error" as const, erro: "Aconteceu um erro ao carregar o recurso" } }
    }

    return { result: { result: "success" as const, recurso: response.data } }
}


