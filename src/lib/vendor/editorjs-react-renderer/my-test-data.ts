export const myTestData = {
  time: 1768387220058,
  blocks: [
    {
      id: "UPKFepfREr",
      type: "header",
      data: {
        text: "Siri и AppIntents в iOS 18+",
        level: 2,
      },
    },
    {
      id: "loGROVco4K",
      type: "paragraph",
      data: {
        text: "Сегодня разговор пойдет о добавлении Siri в ваше приложение. Поддержка комманд Siri - большой плюс вашему приложению",
      },
    },
    {
      id: "0541KSsD_x",
      type: "codeBox",
      data: {
        language: "Auto-detect",
        code: '<span class="hljs-comment" data-empty="false"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment">//</span></span></span></span></span></span></span></span>\n<span class="hljs-comment" data-empty="false"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment">//  ShortcutsProvider.swift</span></span></span></span></span></span></span></span>\n<span class="hljs-comment" data-empty="false"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment">//  IntentsLesson</span></span></span></span></span></span></span></span>\n<span class="hljs-comment" data-empty="false"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment">//</span></span></span></span></span></span></span></span>\n<span class="hljs-comment" data-empty="false"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment">//  Created by Kuanysh Yabekov on 04.01.2026.</span></span></span></span></span></span></span></span>\n<span class="hljs-comment" data-empty="false"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment"><span class="hljs-comment">//</span></span></span></span></span></span></span></span>\n\n<span class="hljs-keyword" data-empty="false"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword">import</span></span></span></span></span></span></span></span> Foundation\n<span class="hljs-keyword" data-empty="false"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword">import</span></span></span></span></span></span></span></span> AppIntents\n\n<span class="hljs-class" data-empty="false"><span class="hljs-keyword"><span class="hljs-class"><span class="hljs-keyword"><span class="hljs-class"><span class="hljs-keyword"><span class="hljs-class"><span class="hljs-keyword"><span class="hljs-class"><span class="hljs-keyword"><span class="hljs-class"><span class="hljs-keyword"><span class="hljs-class"><span class="hljs-keyword"><span class="hljs-class"><span class="hljs-keyword">struct</span></span></span></span></span></span></span></span></span></span></span></span></span></span></span><span class="hljs-class"><span class="hljs-class"><span class="hljs-class"><span class="hljs-class"><span class="hljs-class"><span class="hljs-class"><span class="hljs-class"> </span></span></span></span></span></span></span><span class="hljs-title"><span class="hljs-class"><span class="hljs-title"><span class="hljs-class"><span class="hljs-title"><span class="hljs-class"><span class="hljs-title"><span class="hljs-class"><span class="hljs-title"><span class="hljs-class"><span class="hljs-title"><span class="hljs-class"><span class="hljs-title"><span class="hljs-class"><span class="hljs-title">LessonShortcuts</span></span></span></span></span></span></span></span></span></span></span></span></span></span></span><span class="hljs-class"><span class="hljs-class"><span class="hljs-class"><span class="hljs-class"><span class="hljs-class"><span class="hljs-class"><span class="hljs-class">: </span></span></span></span></span></span></span><span class="hljs-title"><span class="hljs-class"><span class="hljs-title"><span class="hljs-class"><span class="hljs-title"><span class="hljs-class"><span class="hljs-title"><span class="hljs-class"><span class="hljs-title"><span class="hljs-class"><span class="hljs-title"><span class="hljs-class"><span class="hljs-title"><span class="hljs-class"><span class="hljs-title">AppShortcutsProvider</span></span></span></span></span></span></span></span></span></span></span></span></span></span></span><span class="hljs-class"><span class="hljs-class"><span class="hljs-class"><span class="hljs-class"><span class="hljs-class"><span class="hljs-class"><span class="hljs-class"> </span></span></span></span></span></span></span></span>{\n    <span class="hljs-keyword" data-empty="false"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword">static</span></span></span></span></span></span></span></span> <span class="hljs-keyword" data-empty="false"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword"><span class="hljs-keyword">var</span></span></span></span></span></span></span></span> appShortcuts: [<span class="hljs-type" data-empty="false"><span class="hljs-type"><span class="hljs-type"><span class="hljs-type"><span class="hljs-type"><span class="hljs-type"><span class="hljs-type"><span class="hljs-type">AppShortcut</span></span></span></span></span></span></span></span>] {\n        <span class="hljs-type" data-empty="false"><span class="hljs-type"><span class="hljs-type"><span class="hljs-type"><span class="hljs-type"><span class="hljs-type"><span class="hljs-type"><span class="hljs-type">AppShortcut</span></span></span></span></span></span></span></span>(\n            intent: <span class="hljs-type" data-empty="false"><span class="hljs-type"><span class="hljs-type"><span class="hljs-type"><span class="hljs-type"><span class="hljs-type"><span class="hljs-type"><span class="hljs-type">OpenHelloWorld</span></span></span></span></span></span></span></span>(),\n            phrases: [\n                <span class="hljs-string" data-empty="false"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string">"Show hello world in \\(.applicationName)"</span></span></span></span></span></span></span></span>,\n                <span class="hljs-string" data-empty="false"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string">"\\(.applicationName)で挨拶を見せて"</span></span></span></span></span></span></span></span>,\n                <span class="hljs-string" data-empty="false"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string">"Покажи приветствие в \\(.applicationName)"</span></span></span></span></span></span></span></span>,\n            ],\n            shortTitle: <span class="hljs-string" data-empty="false"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string">"Show"</span></span></span></span></span></span></span></span>,\n            systemImageName: <span class="hljs-string" data-empty="false"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string"><span class="hljs-string">"person.and.background.dotted"</span></span></span></span></span></span></span></span>\n        )\n    }\n}\n',
        theme:
          "https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.11.1/build/styles/github-dark.css",
      },
    },
    {
      id: "dYIOxbjtEa",
      type: "paragraph",
      data: {
        text: "Также необходимо настроить следующие части:",
      },
    },
    {
      id: "AIcdPK6b2r",
      type: "codeBox",
      data: {
        language: "swift",
        code: '<font color="#8b949e"><span class="hljs-comment">//</span>\n<span class="hljs-comment">//  MainAppCoordinator.swift</span>\n<span class="hljs-comment">//  Calendar</span>\n<span class="hljs-comment">//</span>\n<span class="hljs-comment">//  Created by Kuanysh Yabekov on 20.12.2025.</span>\n<span class="hljs-comment">//</span>\n\n<span class="hljs-keyword">import</span> Foundation\n<span class="hljs-keyword">import</span> SwiftUI\n<span class="hljs-keyword">import</span> AppDI\n\n<span class="hljs-keyword">public</span> <span class="hljs-class"><span class="hljs-keyword">class</span> <span class="hljs-title">MainAppCoordinator</span>: <span class="hljs-title">Loggable</span> </span>{\n    <span class="hljs-keyword">public</span> <span class="hljs-keyword">var</span> defaultLoggingTag: <span class="hljs-type">LogTag</span> { <span class="hljs-keyword">return</span> .unnamed }\n    \n    <span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">let</span> shared: <span class="hljs-type">MainAppCoordinator</span> = {\n        <span class="hljs-keyword">let</span> dependencyConfiguration = <span class="hljs-type">DependenciesConfigurationBase</span>()\n        <span class="hljs-keyword">let</span> coordinator = <span class="hljs-type">MainAppCoordinator</span>(configuration: dependencyConfiguration)\n        <span class="hljs-keyword">return</span> coordinator\n    }()\n    \n    <span class="hljs-keyword">private</span> <span class="hljs-keyword">var</span> configuration: <span class="hljs-type">DependenciesConfiguration</span>\n    <span class="hljs-keyword">private</span> <span class="hljs-keyword">var</span> coordinatorService: <span class="hljs-type">CoordinatorService</span>\n    \n    <span class="hljs-keyword">init</span>(configuration: <span class="hljs-type">DependenciesConfiguration</span>) {\n        <span class="hljs-keyword">self</span>.configuration = configuration\n        <span class="hljs-keyword">self</span>.configuration.setup()\n        <span class="hljs-keyword">self</span>.configuration.configureContainer()\n        \n        @<span class="hljs-type">Inject</span> <span class="hljs-keyword">var</span> coordinator: <span class="hljs-type">CoordinatorService</span>\n        <span class="hljs-keyword">self</span>.coordinatorService = coordinator\n    }\n    \n    @<span class="hljs-type">ViewBuilder</span>\n    <span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">openMainModule</span><span class="hljs-params">()</span></span> -&gt; some <span class="hljs-type">View</span> {\n        <span class="hljs-type">MainContainerView</span>(coordinator: coordinatorService)\n    }\n}\n</font>',
        theme:
          "https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.11.1/build/styles/github-dark.css",
      },
    },
  ],
  version: "2.31.1",
};

export const myTestDataSimpleText = {
  time: 1768388598363,
  blocks: [
    {
      id: "UPKFepfREr",
      type: "header",
      data: {
        text: "Siri и AppIntents в iOS 18+",
        level: 2,
      },
    },
    {
      id: "loGROVco4K",
      type: "paragraph",
      data: {
        text: "Сегодня разговор пойдет о добавлении Siri в ваше приложение. Поддержка комманд Siri - большой плюс вашему приложению",
      },
    },
    {
      id: "dYIOxbjtEa",
      type: "paragraph",
      data: {
        text: "Также необходимо настроить следующие части:",
      },
    },
    {
      type: "video",
      data: {
        file: {
          url: "https://lando.tigerlips.org/2147421372.mp4?md5=s0PA70fKqxiXm7InG1VZcw&time=1768399667",
        },
        caption: "Моя девушка не только милая",
        autoPlay: false,
        controls: true,
        muted: false,
        stretched: false,
      },
    },
    {
      type: "image",
      data: {
        file: {
          url: "https://i.pinimg.com/736x/4b/a4/79/4ba479d4b1398d1d25d654e0ab878901.jpg",
        },
        caption: "Masya Kujou",
        withBorder: false, // TODO: не работает
        stretched: false,
        withBackground: false, // TODO: не работает
      },
    },
    {
      type: "embed",
      data: {
        service: "coub",
        source: "https://coub.com/view/1czcdf",
        embed: "https://www.youtube.com/embed/RsMikJZhnSQ",
        caption: "My Life",
      },
    },
    {
      id: "O6-mxcVIYx",
      type: "table", // TODO: при обновлении страницы теряется одна строка сверху
      data: {
        withHeadings: false, // TODO: не работает
        stretched: false, // TODO: не работает
        content: [
          ["Название", "Количество", "Стоимость за шт", "Итого"],
          ["Груша", "2", "300", "600"],
          ["Яблоко", "3", "210", "630"],
          ["Апельсин", "1", "503", "503"],
        ],
      },
    },
    {
      type: "list",
      data: {
        style: "ordered",
        items: ["First iteration", "Second iteration"],
      },
    },
    {
      type: "list",
      data: {
        style: "unordered",
        items: ["Item one", "Item two"],
      },
    },
    {
      type: "quote",
      data: {
        text: "Some message in quotes",
        caption: "Kuanysh Yabekov",
        // alignment: "right", TODO: не работает
      },
    },
    {
      type: "checklist",
      data: {
        items: [
          {
            text: "Gather requirements",
            checked: true,
          },
          {
            text: "Develop API",
            checked: true,
          },
          {
            text: "Notify stakeholders",
            checked: false,
          },
          {
            text: "Develop Web App",
            checked: false,
          },
        ],
      },
    },
    {
      type: "warning",
      data: {
        title: "Some title",
        message:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem temporibus quae distinctio facilis in minus quaerat non illum adipisci ab similique eos est eligendi cumque, quibusdam, fugit voluptates omnis pariatur!",
      },
    },
    {
      type: "delimiter",
      data: {},
    },
    {
      type: "linkTool",
      data: {
        link: "https://codex.so",
        meta: {
          title: "CodeX Team",
          site_name: "CodeX",
          description:
            "Club of web-development, design and marketing. We build team learning how to build full-valued projects on the world market.",
          image: {
            url: "https://codex.so/public/app/img/meta_img.png",
          },
        },
      },
    },
    {
      type: "personality",
      data: {
        name: "Reol",
        description:
          "日本製　音楽は不老｜\n" +
          "@RRReol_Official\n" +
          "1.21 NEW ALBUM「 #美辞学 」リリース｜新曲 #うつくしじごく #おとめの肖像 配信中｜LIVE TOUR 2026 '美辞学' 3月より21都市を巡ります",
        link: "https://x.com/RRReol",
        photo:
          "https://www.lisani.jp/admin/wp-content/uploads/2023/09/2309211900-yh-002.jpg",
      },
    },
    {
      id: "AIcdPK6b2r",
      type: "codeBox",
      data: {
        language: "swift",
        code: '<font color="#8b949e"><span class="hljs-comment">//</span>\n<span class="hljs-comment">//  MainAppCoordinator.swift</span>\n<span class="hljs-comment">//  Calendar</span>\n<span class="hljs-comment">//</span>\n<span class="hljs-comment">//  Created by Kuanysh Yabekov on 20.12.2025.</span>\n<span class="hljs-comment">//</span>\n\n<span class="hljs-keyword">import</span> Foundation\n<span class="hljs-keyword">import</span> SwiftUI\n<span class="hljs-keyword">import</span> AppDI\n\n<span class="hljs-keyword">public</span> <span class="hljs-class"><span class="hljs-keyword">class</span> <span class="hljs-title">MainAppCoordinator</span>: <span class="hljs-title">Loggable</span> </span>{\n    <span class="hljs-keyword">public</span> <span class="hljs-keyword">var</span> defaultLoggingTag: <span class="hljs-type">LogTag</span> { <span class="hljs-keyword">return</span> .unnamed }\n    \n    <span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">let</span> shared: <span class="hljs-type">MainAppCoordinator</span> = {\n        <span class="hljs-keyword">let</span> dependencyConfiguration = <span class="hljs-type">DependenciesConfigurationBase</span>()\n        <span class="hljs-keyword">let</span> coordinator = <span class="hljs-type">MainAppCoordinator</span>(configuration: dependencyConfiguration)\n        <span class="hljs-keyword">return</span> coordinator\n    }()\n    \n    <span class="hljs-keyword">private</span> <span class="hljs-keyword">var</span> configuration: <span class="hljs-type">DependenciesConfiguration</span>\n    <span class="hljs-keyword">private</span> <span class="hljs-keyword">var</span> coordinatorService: <span class="hljs-type">CoordinatorService</span>\n    \n    <span class="hljs-keyword">init</span>(configuration: <span class="hljs-type">DependenciesConfiguration</span>) {\n        <span class="hljs-keyword">self</span>.configuration = configuration\n        <span class="hljs-keyword">self</span>.configuration.setup()\n        <span class="hljs-keyword">self</span>.configuration.configureContainer()\n        \n        @<span class="hljs-type">Inject</span> <span class="hljs-keyword">var</span> coordinator: <span class="hljs-type">CoordinatorService</span>\n        <span class="hljs-keyword">self</span>.coordinatorService = coordinator\n    }\n    \n    @<span class="hljs-type">ViewBuilder</span>\n    <span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">openMainModule</span><span class="hljs-params">()</span></span> -&gt; some <span class="hljs-type">View</span> {\n        <span class="hljs-type">MainContainerView</span>(coordinator: coordinatorService)\n    }\n}\n</font>',
        theme:
          "https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.11.1/build/styles/github-dark.css",
      },
    },
  ],
  version: "2.31.1",
};
