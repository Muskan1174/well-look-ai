export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t border-border mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-bold text-lg text-primary mb-2">WellLook AI</h3>
            <p className="text-sm text-muted-foreground">Your personal AI for skin, mind, and confidence.</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>

          {/* Crisis Support */}
          <div>
            <h4 className="font-semibold mb-4">Crisis Support</h4>
            <p className="text-sm text-muted-foreground mb-2">If you're in crisis, please contact:</p>
            <a href="tel:988" className="text-primary font-semibold hover:underline">
              988 Suicide & Crisis Lifeline
            </a>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-border pt-8">
          <p className="text-xs text-muted-foreground text-center">
            WellLook AI provides informational guidance only. We do not store personal or medical data. These
            recommendations are general tips and not a substitute for professional medical advice.
          </p>
          <p className="text-xs text-muted-foreground text-center mt-4">© 2025 WellLook AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
