<script lang="ts">
    import { goto } from "$app/navigation";
    import { cadastrar } from "$lib/auth.svelte";
    import type { USER_ROLES } from "@backend/types";
    import { getAuthStatus } from "$lib/auth.svelte";

    let erros = $state("");
    
    let nome = $state("");

    let senha = $state("");

    
    async function handleSubmit() {

        const result = await cadastrar(nome, senha);

        if (result.result === "error") {
            erros = result.message;
            return;
        }

        await goto("/");

    }
</script>

<h1>Cadastro</h1>

{#if erros}
    <p style="color: red">{erros}</p>
{/if}

<label for="nome">Nome:</label>
<input id="nome" type="text" bind:value={nome} />



<label for="senha">Senha:</label>
<input id="senha" type="password" bind:value={senha} />


<button onclick={handleSubmit}>Cadastrar</button>
