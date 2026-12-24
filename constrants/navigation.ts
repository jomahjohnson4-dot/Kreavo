import { Home, LucideIcon } from "lucide-react";
import { name } from "next/dist/server/ci-info";

interface NavItem{
    name:string;
    href:string;
    items?:{
        title:string;
        description:string
    }[]
}

interface auth{
    name:string;
    href:string;
    kiatu?:string;
}

export const navtab: NavItem[]=[
    {
        name: "Platform",
        href:"/",
        items:[{
            title:"Creator Vault",
            description:"Valuable creators in one place"
        },
        {
            title:"Brand Discovery",
            description:"Get matched by content style..."
        }
    ]
    },
    {
        name: "Creators",
        href:"/creators"
    },
    {
        name:"Brands",
        href:"/brands"
    },
    {
        name:"Campaigns",
        href:"/campaigns"
    }
]

export const authTab: auth[]=[
    {
        name:"signin",
        href:"/signin"
    },
    {
        name:"signup",
        href:"/signup",
        kiatu:'kiatu'
    }
]