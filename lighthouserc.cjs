// @MX:NOTE Step096 encodes the Core Web Vitals thresholds used by LHCI's CommonJS config loader.
module.exports = {
	ci: {
		collect: {
			url: ["http://127.0.0.1:4173"],
			numberOfRuns: 3,
		},
		assert: {
			assertions: {
				"categories.performance": ["error", { minScore: 0.9 }],
				"largest-contentful-paint": ["error", { maxNumericValue: 2500 }],
				"cumulative-layout-shift": ["error", { maxNumericValue: 0.1 }],
				"server-response-time": ["error", { maxNumericValue: 800 }],
			},
		},
		upload: {
			target: "filesystem",
			outputDir: "step_archive/lhci-results/step096",
		},
	},
};
