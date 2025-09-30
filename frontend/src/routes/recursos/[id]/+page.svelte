<script lang="ts">
    import { getApi } from "$lib/api.svelte";
    import type { PageProps } from "./$types";
    import type { ConsultaEstadoResult } from "@backend/Recurso/ConsultaEstadoResult";

    let { data, params }: PageProps = $props();

    let { result } = data;

    async function reservar(minutos: number) {

        const now = Date.now();

        const reservaTimestamp = new Date(now + minutos * 60000);

        const result = await getApi()
            .api.recurso({ id: params.id })
            .reservar.post({
                expiracao: reservaTimestamp.toISOString(),
            });

        if (result.error) {
            alert("Erro ao reservar: " + result.error);
            return;
        }

    }
</script>

<div class="recurso-container">
    <h1>Detalhes do Recurso</h1>

    {#if result.result === "error"}
        <div class="error-message">
            <span class="error-icon">&#9888;</span>
            <p>
                Erro ao carregar o recurso: <span class="error-text"
                    >{result.erro}</span
                >
            </p>
        </div>
    {:else if result.result === "success"}
        <div class="recurso-card">
            <h2 class="card-title">Informações do Recurso</h2>
            <div class="recurso-info">
                <div class="info-row">
                    <span class="info-key">Nome:</span>
                    <span class="info-value">{result.recurso.nome}</span>
                </div>
                <div class="info-row">
                    <span class="info-key">Descrição:</span>
                    <span class="info-value">{result.recurso.descricao}</span>
                </div>
                {#if result.recurso.estado}
                    <div class="estado-card">
                        <h3 class="estado-title">Estado</h3>
                        <div class="estado-info">
                            <div class="estado-row">
                                <span class="estado-key">Situação:</span>
                                <span class="estado-value"
                                    >{result.recurso.estado.estado}</span
                                >
                            </div>
                        </div>
                        {#if result.recurso.estado.estado === "disponivel"}
                            <div class="reservar-botoes">
                                <button onclick={() => reservar(1)}>Reservar por 1 minuto</button>
                                <button onclick={() => reservar(10)}>Reservar por 10 minutos</button>
                                <button onclick={() => reservar(60)}>Reservar por 1 hora</button>
                            </div>
                        {/if}
                    </div>
                {/if}
            </div>
        </div>
    {/if}
</div>

<style>
    .recurso-container {
        max-width: 600px;
        margin: 2rem auto;
        padding: 2rem;
        background: #fff;
        border-radius: 12px;
        box-shadow: 0 2px 16px rgba(0, 0, 0, 0.08);
    }
    h1 {
        text-align: center;
        font-size: 2rem;
        margin-bottom: 1.5rem;
        color: #1976d2;
    }
    .recurso-card {
        background: #f8f9fa;
        border-radius: 8px;
        padding: 1.5rem;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.06);
        margin-top: 1.5rem;
    }
    .card-title {
        font-size: 1.3rem;
        color: #1976d2;
        margin-bottom: 1rem;
        text-align: left;
    }
    .recurso-info {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    .info-row {
        display: flex;
        align-items: flex-start;
        background: #e3f2fd;
        border-radius: 6px;
        padding: 0.7rem 1rem;
        box-shadow: 0 1px 3px rgba(25, 118, 210, 0.07);
    }
    .info-key {
        font-weight: bold;
        color: #1976d2;
        min-width: 120px;
        margin-right: 1rem;
    }
    .info-value {
        color: #333;
        word-break: break-word;
        white-space: pre-wrap;
    }
    .error-message {
        background: #ffebee;
        color: #c62828;
        border-radius: 8px;
        padding: 1rem;
        margin: 2rem 0;
        display: flex;
        align-items: center;
        gap: 1rem;
        box-shadow: 0 1px 6px rgba(198, 40, 40, 0.06);
    }
    .error-icon {
        font-size: 2rem;
        margin-right: 0.5rem;
    }
    .error-text {
        font-weight: bold;
    }
    @media (max-width: 600px) {
        .recurso-container {
            padding: 0.5rem;
        }
        .recurso-card {
            padding: 1rem;
        }
        h1 {
            font-size: 1.3rem;
        }
    }
</style>
