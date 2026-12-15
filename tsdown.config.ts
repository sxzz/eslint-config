import { RequireCJS } from 'rolldown-plugin-require-cjs'
import { nodeLib } from 'tsdown-preset-sxzz'

export default nodeLib(
  { entry: ['src/{index,oxfmt}.ts'] },
  { plugins: [RequireCJS()] },
)
