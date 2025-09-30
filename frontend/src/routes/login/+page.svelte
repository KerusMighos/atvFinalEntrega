<script lang="ts">
    import { goto } from "$app/navigation";
    import { getApi } from "$lib/api.svelte";
    import { login } from "$lib/auth.svelte";

    let nome = $state("");
    let senha = $state("");
    let erros = $state("");

    async function handleSubmit() {
        const result = await login(nome, senha);

        if (result.result === "error") {
            erros = result.message;
            return;
        }

        await goto("/");
    }


</script>

<h1>Login</h1>

{#if erros}
    <p style="color: red">{erros}</p>
{/if}

<label for="nome">Nome:</label>
<input id="nome" type="text" bind:value={nome} />

<label for="senha">Senha:</label>
<input id="senha" type="password" bind:value={senha} />

<button onclick={handleSubmit}>Entrar</button>
