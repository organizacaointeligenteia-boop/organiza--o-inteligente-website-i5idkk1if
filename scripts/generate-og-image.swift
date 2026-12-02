import AppKit

let width = 1200
let height = 630
let image = NSImage(size: NSSize(width: width, height: height))
image.lockFocus()

NSColor(calibratedRed: 0.06, green: 0.17, blue: 0.29, alpha: 1).setFill()
NSRect(x: 0, y: 0, width: width, height: height).fill()

NSColor(calibratedRed: 0.15, green: 0.40, blue: 0.64, alpha: 1).setFill()
NSBezierPath(roundedRect: NSRect(x: 38, y: 38, width: 1124, height: 554), xRadius: 34, yRadius: 34).fill()

NSColor(calibratedRed: 0.13, green: 0.69, blue: 0.44, alpha: 1).setFill()
NSBezierPath(roundedRect: NSRect(x: 78, y: 505, width: 16, height: 48), xRadius: 8, yRadius: 8).fill()

let brand = "ORGANIZAÇÃO INTELIGENTE" as NSString
brand.draw(in: NSRect(x: 110, y: 504, width: 650, height: 55), withAttributes: [
  .font: NSFont.systemFont(ofSize: 26, weight: .bold),
  .foregroundColor: NSColor.white,
  .kern: 2.2,
])

let heading = "Organize sua rotina.\nExecute o que importa." as NSString
heading.draw(in: NSRect(x: 78, y: 250, width: 750, height: 220), withAttributes: [
  .font: NSFont.systemFont(ofSize: 58, weight: .bold),
  .foregroundColor: NSColor.white,
  .paragraphStyle: {
    let p = NSMutableParagraphStyle()
    p.lineSpacing = 7
    return p
  }(),
])

let subtitle = "Guias, checklists e ferramentas práticas" as NSString
subtitle.draw(in: NSRect(x: 80, y: 181, width: 700, height: 50), withAttributes: [
  .font: NSFont.systemFont(ofSize: 26, weight: .regular),
  .foregroundColor: NSColor(calibratedWhite: 0.91, alpha: 1),
])

NSColor(calibratedRed: 0.09, green: 0.26, blue: 0.42, alpha: 1).setFill()
NSBezierPath(roundedRect: NSRect(x: 79, y: 100, width: 292, height: 53), xRadius: 26, yRadius: 26).fill()
let badge = "organizeinteligente.com.br" as NSString
badge.draw(in: NSRect(x: 101, y: 110, width: 260, height: 35), withAttributes: [
  .font: NSFont.systemFont(ofSize: 19, weight: .medium),
  .foregroundColor: NSColor.white,
])

// A small planner illustration keeps the image legible at social-card sizes.
NSColor(calibratedRed: 0.96, green: 0.98, blue: 1, alpha: 1).setFill()
NSBezierPath(roundedRect: NSRect(x: 849, y: 113, width: 250, height: 357), xRadius: 22, yRadius: 22).fill()
NSColor(calibratedRed: 0.13, green: 0.42, blue: 0.64, alpha: 1).setFill()
NSBezierPath(roundedRect: NSRect(x: 875, y: 415, width: 197, height: 24), xRadius: 8, yRadius: 8).fill()
for row in 0..<5 {
  let y = 363 - row * 52
  NSColor(calibratedRed: 0.13, green: 0.69, blue: 0.44, alpha: 1).setFill()
  NSBezierPath(roundedRect: NSRect(x: 876, y: y, width: 20, height: 20), xRadius: 5, yRadius: 5).fill()
  NSColor(calibratedRed: 0.70, green: 0.79, blue: 0.87, alpha: 1).setFill()
  NSBezierPath(roundedRect: NSRect(x: 912, y: y + 5, width: row == 4 ? 100 : 150, height: 10), xRadius: 5, yRadius: 5).fill()
}

image.unlockFocus()
guard let tiff = image.tiffRepresentation,
      let bitmap = NSBitmapImageRep(data: tiff),
      let png = bitmap.representation(using: .png, properties: [:]) else {
  fatalError("Não foi possível gerar a imagem")
}
let output = CommandLine.arguments.count > 1 ? CommandLine.arguments[1] : "public/og-image.png"
try png.write(to: URL(fileURLWithPath: output))
