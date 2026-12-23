// Libraries that JavaScript and TypeScript programs can import by name.
import * as lodash from "lodash"; import * as mathjs from "mathjs"; import dayjs from "dayjs"; import * as stats from "simple-statistics"; import * as d3 from "d3-array";
export const libs = { lodash: lodash.default ?? lodash, _: lodash.default ?? lodash, mathjs, dayjs, "simple-statistics": stats, "d3-array": d3 };
