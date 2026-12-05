
    var chart_config = {
        chart: {
            container: "#custom-colored",
            scrollbar: "fancy",
            rootOrientation:  'NORTH', // NORTH || EAST || WEST || SOUTH
            nodeAlign: "BOTTOM",
            node: {
                collapsable: true,
                HTMLclass: 'nodeExample1'
            },
            animation: {
                nodeAnimation: "easeOutBounce",
                nodeSpeed: 700,
                connectorsAnimation: "bounce",
                connectorsSpeed: 700
            }
        },
        nodeStructure: {
            text: {
                name: "NIVEL 1",
                title: "",
                contact: ""
            },
            link: {  href: "http://www.google.com" },
            image: "../recursos/tree/images/orgu.ico.gif",
            collapsed: false,
            HTMLclass: 'Aqua',
            children: [
                {   
                    text:{
                        name: "NIVEL 1.1",
                        title: "",
                        contact: ""
                    },
                    link: {  href: "http://www.google.com" },
                    image: "../recursos/tree/images/orgu.ico.gif",
                    collapsed: true,
                    HTMLclass: 'blue',
                    children: [
                        {
                            text:{
                                name: "NIVEL 1.1.1",
                                title: "",
                                contact: ""
                            },
                            link: {  href: "http://www.google.com" },
                            HTMLclass: 'light-gray',
                            collapsed: true,
                            image: "../recursos/tree/images/orgu.ico.gif"
                        },
                        {
                            text:{
                                name: "NIVEL 1.1.2",
                                title: "",
                                contact: ""
                            },
                            link: {  href: "http://www.google.com" },
                            HTMLclass: 'light-gray',
                            collapsed: true,
                            image: "../recursos/tree/images/orgu.ico.gif"
                        }
                    ]
                },
                {
                    childrenDropLevel: 2,
                    text:{
                        name: "NIVEL 1.2",
                        title: "",
                        contact: ""
                    },
                    link: {  href: "http://www.google.com" },
                    HTMLclass: 'blue',
                    collapsed: true,
                    image: "../recursos/tree/images/orgu.ico.gif",
                    children: [
                        {
                            text:{
                                name: "NIVEL 1.2.1",
                                title: "",
                                contact: ""
                            },
                            link: {  href: "http://www.google.com" },
                            HTMLclass: 'light-gray',
                            collapsed: true,
                            image: "../recursos/tree/images/orgu.ico.gif"
                        },
                        {
                            text:{
                                name: "NIVEL 1.2.2",
                                title: "",
                                contact: ""
                            },
                            link: {  href: "http://www.google.com" },
                            HTMLclass: 'light-gray',
                            collapsed: true,
                            image: "../recursos/tree/images/orgu.ico.gif"
                        },
                        {
                            text:{
                                name: "NIVEL 1.2.3",
                                title: "",
                                contact: ""
                            },
                            link: {  href: "http://www.google.com" },
                            HTMLclass: 'light-gray',
                            collapsed: true,
                            image: "../recursos/tree/images/orgu.ico.gif"
                        }
                    ]
                },
                {
                    text:{
                        name: "NIVEL 1.3",
                        title: "",
                        contact: "",
                    },
                    link: {  href: "http://www.google.com" },
                    HTMLclass: 'blue',
                    collapsed: true,
                    image: "../recursos/tree/images/orgu.ico.gif",
                    children: [
                        {
                            text:{
                                name: "NIVEL 1.3.1",
                                title: "",
                                contact: ""
                            },
                            link: {  href: "http://www.google.com" },
                            HTMLclass: 'light-gray',
                            collapsed: true,
                            image: "../recursos/tree/images/orgu.ico.gif"
                        }
                    ]
                }
            ]
        }
    };

