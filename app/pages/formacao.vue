<script setup lang="ts">
  const { data } = await useFetch('/api/certificados')

  const certificados = computed(() => {
    if (!data.value) return []
    return data.value.map((certificado) => ({
      tags: certificado.tags.split(',').map((tag: string) => tag.trim()),
      titulo: certificado.nome,
      conteudo: certificado.descricao,
      plataforma: certificado.instituicao,
      status: certificado.status,
      dataFeito: certificado.data,
      horas: certificado.horas,
      linkCertificado: certificado.link,
    }))
  })

  // Certificado com status ainda está em andamento, então não entra na conta.
  const concluidos = computed(() => certificados.value.filter((certificado) => !certificado.status))
  const totalHoras = computed(() =>
    concluidos.value.reduce((total, certificado) => total + certificado.horas, 0),
  )
</script>
<template>
  <section id="formacao" class="py-18">
    <div class="entrada text-center font-serif">
      <h3
        class="w-max rounded-full border border-primary px-6 py-1 text-lg text-primary no-underline">
        Formação
      </h3>
      <h1 class="mt-8 text-left text-4xl font-bold text-primary italic sm:text-5xl md:text-6xl">
        Cursos & Certificações
      </h1>

      <p class="mt-8 max-w-[65ch] text-left text-lg leading-relaxed text-muted-foreground">
        Formação acadêmica, certificações técnicas e o que estou estudando agora.
      </p>
    </div>
    <div class="entrada mt-10 flex flex-wrap gap-x-10 gap-y-5 font-serif" style="--ordem: 2">
      <div class="flex items-center gap-3">
        <Contador :valor="concluidos.length" class="text-4xl font-bold text-primary" />
        <p class="max-w-[9ch] text-sm leading-tight text-muted-foreground italic">
          {{ concluidos.length === 1 ? 'Certificado' : 'Certificados' }}
        </p>
      </div>
      <div class="flex items-center gap-3">
        <Contador :valor="totalHoras" sufixo="h" class="text-4xl font-bold text-primary" />
        <p class="max-w-[9ch] text-sm leading-tight text-muted-foreground italic">
          em certificados
        </p>
      </div>
      <div class="flex items-center gap-3">
        <Contador :valor="4" class="text-4xl font-bold text-primary" />
        <p class="max-w-[25ch] text-sm leading-tight text-muted-foreground italic">Áreas de Foco</p>
      </div>
    </div>
  </section>
  <section class="full-bleed bg-background-light py-16">
    <div class="mx-auto max-w-5xl px-6">
      <div v-surge class="flex flex-row items-center gap-4 font-serif">
        <Icon name="famicons:school-sharp" class="shrink-0 text-5xl text-background-dark" />
        <div class="flex flex-col">
          <span class="text-sm tracking-wide text-background-dark/70 uppercase"
            >Formação Acadêmica</span
          >
          <h2 class="text-2xl font-bold text-background-dark">Cursos</h2>
        </div>
      </div>

      <div class="mt-10 flex flex-col gap-8">
        <FormacaoAcad v-for="curso in formacao" :key="curso.titulo" v-surge v-bind="curso" />
      </div>
    </div>
  </section>
  <section class="py-10">
    <div v-surge class="flex flex-row items-center gap-4 font-serif">
      <Icon name="ant-design:safety-certificate-outlined" class="shrink-0 text-5xl text-primary" />
      <div class="flex flex-col">
        <span class="text-sm tracking-wide text-muted-foreground uppercase">Conquistas</span>
        <h2 class="text-2xl font-bold text-foreground">Certificações</h2>
      </div>
    </div>

    <div class="mt-10 flex flex-col gap-4">
      <Certificacoes
        v-for="(cert, i) in certificados"
        :key="cert.titulo"
        v-surge="i"
        v-bind="cert" />
    </div>
  </section>
  <section class="py-10">
    <div v-surge class="flex flex-row items-center gap-4 font-serif">
      <Icon name="basil:book-open-outline" class="shrink-0 text-5xl text-primary" />
      <div class="flex flex-col">
        <span class="text-sm tracking-wide text-muted-foreground uppercase"
          >Aprendizado contínuo</span
        >
        <h2 class="text-2xl font-bold text-foreground">Estudando agora</h2>
      </div>
    </div>

    <!-- Sempre na horizontal: no celular, a trilha desliza para o lado -->
    <ol
      class="-mx-6 mt-6 flex snap-x scroll-px-6 overflow-x-auto px-6 pt-6 pb-4 sm:mx-0 sm:overflow-visible sm:px-0">
      <Estudos v-for="(estudo, i) in estudos" :key="estudo.titulo" :ordem="i" v-bind="estudo" />
    </ol>
  </section>
</template>
