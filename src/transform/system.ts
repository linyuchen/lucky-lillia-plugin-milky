import { GetImplInfoOutput } from '../generated/schema.js'

export function transformProtocolOsType(type: string): GetImplInfoOutput['qq_protocol_type'] {
  // type = profile.devType (Linux / Windows / Mac / Watch / iPhone / iPad / phone / tablet)
  switch (type) {
    case 'Linux':
      return 'linux';
    case 'Mac':
      return 'macos';
    case 'Watch':
      return 'watch';
    case 'iPhone':
      return 'iphone';
    case 'iPad':
      return 'ipad';
    case 'phone':
    case 'tablet':
      return 'harmony';
    default:
      return 'windows';
  }
}
