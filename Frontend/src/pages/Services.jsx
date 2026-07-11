import { Calendar, Wrench, CheckCircle } from 'lucide-react';

const Services = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-textDark mb-8">Professional Installation Services</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column: Service Details */}
        <div>
          <p className="text-textLight mb-8 text-lg">
            Need help setting up your ecosystem? Our technicians specialize in integrating modern automation securely with your existing electrical setup.
          </p>

          <div className="space-y-6">
            {/* Service 1 */}
            <div className="flex gap-4 p-5 bg-surface rounded-xl border border-secondary/20 hover:shadow-md transition-shadow">
              <div className="text-primary mt-1"><Wrench size={24} /></div>
              <div>
                <h3 className="text-xl font-bold text-textDark">Legacy Appliance Retrofitting</h3>
                <p className="text-sm text-textLight mt-1">
                  Integration of traditional BLDC ceiling fans and older AC units into voice-controlled systems using customized IR blasters and smart nodes.
                </p>
                <p className="text-primary font-semibold mt-2">₹1499 / unit</p>
              </div>
            </div>

            {/* Service 2 */}
            <div className="flex gap-4 p-5 bg-surface rounded-xl border border-secondary/20 hover:shadow-md transition-shadow">
              <div className="text-primary mt-1"><CheckCircle size={24} /></div>
              <div>
                <h3 className="text-xl font-bold text-textDark">Custom Lighting Integration</h3>
                <p className="text-sm text-textLight mt-1">
                  Professional routing, concealed wiring, and diffusion setup for modular LED strips and ambient room lighting.
                </p>
                <p className="text-primary font-semibold mt-2">₹999 / room</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Booking Form */}
        <div className="bg-surface p-8 rounded-xl border border-secondary/20 shadow-sm">
          <h2 className="text-2xl font-bold text-textDark mb-6">Book an Appointment</h2>
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            
            <div>
              <label className="block text-sm font-semibold text-textLight mb-1">Service Required</label>
              <select className="w-full p-3 rounded-lg border border-secondary/30 bg-background text-textDark focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all">
                <option>Legacy Appliance Retrofitting</option>
                <option>Custom Lighting Integration</option>
                <option>General Smart Home Setup</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-textLight mb-1">Preferred Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3.5 text-textLight" size={20} />
                <input 
                  type="date" 
                  className="w-full pl-10 p-3 rounded-lg border border-secondary/30 bg-background text-textDark focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" 
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-textLight mb-1">Project Details</label>
              <textarea 
                rows="4" 
                placeholder="E.g., I need to automate a standard ceiling fan and install 5m of LED strips..." 
                className="w-full p-3 rounded-lg border border-secondary/30 bg-background text-textDark focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
              ></textarea>
            </div>

            <button type="submit" className="w-full bg-textDark text-white py-3 rounded-lg font-bold hover:bg-secondary transition-colors mt-4">
              Request Booking
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Services;