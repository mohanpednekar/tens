// Runs before any game module so engine/format.js finds Intl.NumberFormat at load time.
import { installNumberFormat } from './numberFormat.js'

installNumberFormat()
