<script lang="ts">
    import { invalidate } from "$app/navigation";
    import { onDestroy } from "svelte";
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props();

    let { recursos } = data;

    let interval = setInterval(async () => await invalidate("recursos:recursos"), 5000);

    onDestroy(() => clearInterval(interval));
</script>

<div class="recursos-container">
    <h1>Recursos</h1>
    <table>
        <thead>
            <tr>
                <th>Nome</th>
                <th>Descrição</th>
                <th>Estado</th>
                    <th>Detalhes</th>
            </tr>
        </thead>
        <tbody>
            {#each recursos as recurso}
                <tr>
                    <td>{recurso.nome}</td>
                    <td>{recurso.descricao}</td>
                    <td>{recurso.estado.estado}</td>
                    <td>
                        <a href={`/recursos/${recurso.id}`} title="Ver detalhes" class="lupa-link">
                            <svg width="22" height="22" fill="none" stroke="#1976d2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        </a>
                    </td>
                </tr>
            {/each}
        </tbody>
    </table>
</div>

<style>
    .recursos-container {
        max-width: 900px;
        margin: 2rem auto;
        padding: 2rem;
        background: #fff;
        border-radius: 12px;
        box-shadow: 0 2px 16px rgba(0,0,0,0.08);
    }
    h1 {
        text-align: center;
        font-size: 2rem;
        margin-bottom: 1.5rem;
        color: #1976d2;
    }
    table {
        width: 100%;
        border-collapse: collapse;
        background: #fafbfc;
        box-shadow: 0 1px 4px rgba(0,0,0,0.04);
    }
    th, td {
        padding: 0.75rem 1rem;
        border-bottom: 1px solid #e5e7eb;
        text-align: left;
    }
    th {
        background: #f0f4f8;
        color: #1976d2;
        font-weight: 600;
        font-size: 1.05rem;
    }
    tr:last-child td {
        border-bottom: none;
    }
    tr:hover {
        background: #e3f2fd;
        transition: background 0.2s;
    }
    .lupa-link {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0.25rem;
        border-radius: 50%;
        background: #e3f2fd;
        transition: background 0.2s;
        cursor: pointer;
        border: none;
        outline: none;
        text-decoration: none;
    }
    .lupa-link:hover {
        background: #bbdefb;
        box-shadow: 0 0 0 2px #1976d233;
    }
    @media (max-width: 600px) {
        .recursos-container {
            padding: 0.5rem;
        }
        table, th, td {
            font-size: 0.95rem;
        }
    }
</style>
