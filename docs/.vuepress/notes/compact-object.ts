import { defineCollection } from "vuepress-theme-plume";

export default defineCollection({
	dir: "compact-object",
	sidebar: [
		{
			text: "黑洞与致密天体",
			collapsed: false,
			link: "/compact-object/",
			items: [
				"lesson-1",
                "lesson-2",
                "lesson-3",
                "lesson-4",
                "lesson-5",
                "lesson-6",
                "lesson-7",
                "lesson-8",
                "lesson-9",
                "lesson-10",
                "lesson-11",
                "lesson-12",
                "lesson-13",
			],
		},
	],
	type: "doc",
	title: "黑洞与致密天体"
});
