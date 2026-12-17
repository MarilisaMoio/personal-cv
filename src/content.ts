export const stack: string[] = [
    "html.png",
    "css.png",
    "sass.png",
    "bootstrap.png",
    "tailwind.png",
    "js.png",
    //"typescript.png",
    //"vue.png",
    "react.png",
    "php.png",
    //"laravel.png",
    "mysql.png",
    "csharp.png"
];

import { Translated } from "@/language"

interface hobby {
    name: Translated<string>,
    text: Translated<string>
}

export const hobbies: hobby[] = [
    {
        name: {
            it: "Suonare il basso",
            en: "Playing bass"
        },
        // text: "mi ha portata a ricercare il continuo miglioramento."
        text: {
            it: "appassionata in generale della musica, dal Djent al Kpop; questo strumento mi ha portata a ricercare il costante miglioramento.",
            en: "passionate about music in general, from Djent to Kpop; this instrument has led me to constantly strive for improvement."
        }
    },
    {
        name: {
            it: "Videogames",
            en: "Video games"
        },
        text: {
            it: "non solo è un costante stimolo nel cogliere sempre nuove sfide, ma anche un mezzo per comprendere il valore della collaborazione.",
            en: "not only a constant drive to take on new challenges, but also a way to understand the value of collaboration."
        }
    }
]