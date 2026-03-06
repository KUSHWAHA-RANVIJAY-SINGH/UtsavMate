'use client';

import React from 'react';
import { Users, Snowflake, User, Flower, Check, XCircle } from 'lucide-react';

interface VehicleSpecsWidgetProps {
         vehicleDetails: {
                  seatingCapacity?: string;
                  acAvailable?: string;
                  driverIncluded?: string;
                  decorationPolicy?: string;
         };
}

const VehicleSpecsWidget: React.FC<VehicleSpecsWidgetProps> = ({ vehicleDetails }) => {
         const specs = [
                  {
                           label: vehicleDetails.seatingCapacity || 'N/A',
                           icon: <Users className="text-blue-500" size={20} />,
                           value: !!vehicleDetails.seatingCapacity
                  },
                  {
                           label: vehicleDetails.acAvailable || 'Non-AC',
                           icon: <Snowflake className={vehicleDetails.acAvailable === 'AC Available' ? 'text-cyan-500' : 'text-slate-400'} size={20} />,
                           value: vehicleDetails.acAvailable === 'AC Available'
                  },
                  {
                           label: vehicleDetails.driverIncluded === 'Yes' ? 'Driver Included' : 'No Driver',
                           icon: <User className={vehicleDetails.driverIncluded === 'Yes' ? 'text-amber-500' : 'text-slate-400'} size={20} />,
                           value: vehicleDetails.driverIncluded === 'Yes'
                  },
                  {
                           label: vehicleDetails.decorationPolicy === 'Included' ? 'Decoration Incl.' :
                                    vehicleDetails.decorationPolicy === "Customer's Choice" ? "Customer's Choice" : 'No Decoration',
                           icon: <Flower className={vehicleDetails.decorationPolicy !== 'Not Allowed' ? 'text-rose-500' : 'text-slate-400'} size={20} />,
                           value: vehicleDetails.decorationPolicy !== 'Not Allowed'
                  }
         ];

         return (
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                           <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
                                    <span className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center mr-3">
                                             <Check size={18} />
                                    </span>
                                    Vehicle Specifications
                           </h3>

                           <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                    {specs.map((spec, index) => (
                                             <div
                                                      key={index}
                                                      className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-300 ${spec.value === false
                                                               ? 'bg-slate-50 border-slate-100 opacity-70'
                                                               : 'bg-white border-slate-200 hover:border-amber-200 hover:shadow-md'
                                                               }`}
                                             >
                                                      <div className="mb-3 p-2 rounded-full bg-slate-50">
                                                               {spec.icon}
                                                      </div>
                                                      <span className={`text-[13px] md:text-sm font-bold text-center ${spec.value === false ? 'text-slate-500' : 'text-slate-800'}`}>
                                                               {spec.label}
                                                      </span>
                                             </div>
                                    ))}
                           </div>
                  </div>
         );
};

export default VehicleSpecsWidget;
