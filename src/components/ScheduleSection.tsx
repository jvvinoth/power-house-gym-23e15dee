import { Calendar, Clock, User } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function ScheduleSection() {
  const { sectionLabel, headline, subtext, note, weekSchedule } = siteContent.schedule;

  return (
    <section id="schedule" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Heading Block */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm tracking-widest font-semibold uppercase">
            {sectionLabel}
          </p>
          <h2 className="text-primary font-display text-4xl md:text-5xl font-bold mt-3">
            {headline}
          </h2>
          <p className="text-text-muted text-lg mt-4 max-w-3xl mx-auto leading-relaxed">
            {subtext}
          </p>
        </div>

        {/* Schedule Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {weekSchedule.map((daySchedule) => (
            <div
              key={daySchedule.day}
              className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-accent transition-colors duration-200"
            >
              {/* Day Header */}
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200">
                <Calendar size={20} className="text-accent" />
                <h3 className="text-primary font-bold text-lg">{daySchedule.day}</h3>
              </div>

              {/* Classes */}
              <div className="space-y-4">
                {daySchedule.classes.map((classItem, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center gap-2 text-accent font-semibold text-sm">
                      <Clock size={16} />
                      <span>{classItem.time}</span>
                    </div>
                    <p className="text-primary font-semibold">{classItem.name}</p>
                    <div className="flex items-center gap-2 text-text-muted text-sm">
                      <User size={14} />
                      <span>{classItem.instructor}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-text-muted text-sm text-center italic">{note}</p>
      </div>
    </section>
  );
}
