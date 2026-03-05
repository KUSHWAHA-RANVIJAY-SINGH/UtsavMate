'use client';

import React from 'react';
import { Users, Bed, Car, Utensils, Check } from 'lucide-react';

interface HallHighlightsWidgetProps {
         hallDetails: {
                  guestCapacity?: string;
                  roomsAvailable?: string;
                  parkingSpace?: string;
                  cateringPolicy?: string;
         };
}

const HallHighlightsWidget: React.FC<HallHighlightsWidgetProps> = ({ hallDetails }) => {
         const highlights = [
                  {
                           label: hallDetails.guestCapacity || 'Capacity N/A',
                           subLabel: 'Guest Capacity',
                           icon: <Users className="text-blue-500" size={24} />,
                           bg: 'bg-blue-50'
                  },
                  {
                           label: hallDetails.roomsAvailable || 'No Rooms',
                           subLabel: 'Accommodation',
                           icon: <Bed className="text-emerald-500" size={24} />,
                           bg: 'bg-emerald-50'
                  },
                  {
                           label: hallDetails.parkingSpace || 'No Parking',
                           subLabel: 'Parking Space',
                           icon: <Car className="text-amber-500" size={24} />,
                           bg: 'bg-amber-50'
                  },
                  {
                           label: hallDetails.cateringPolicy || 'Catering Policy',
                           subLabel: 'Food & Catering',
                           icon: <Utensils className="text-rose-500" size={24} />,
                           bg: 'bg-rose-50'
                  }
         ];

         return (
                  <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 md:p-8 hover:shadow-md transition-shadow duration-300">
                           <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center">
                                    <span className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center mr-4 shadow-sm">
                                             <Check size={20} strokeWidth={2.5} />
                                    </span>
                                    Hall Highlights & Specs
                           </h3>

                           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {highlights.map((item, index) => (
                                             <div
                                                      key={index}
                                                      className="flex flex-col items-center text-center p-6 rounded-2xl border border-slate-50 hover:border-rose-100 hover:bg-rose-50/30 transition-all duration-300 group"
                                             >
                                                      <div className={`mb-4 p-4 rounded-2xl ${item.bg} group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                                                               {item.icon}
                                                      </div>
                                                      <span className="text-sm font-semibold text-slate-800 mb-1">
                                                               {item.label}
                                                      </span>
                                                      <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
                                                               {item.subLabel}
                                                      </span>
                                             </div>
                                    ))}
                           </div>
                  </div>
         );
};

export default HallHighlightsWidget;
