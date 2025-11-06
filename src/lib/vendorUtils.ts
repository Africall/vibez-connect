// Utility functions for vendor-related calculations and logic

/**
 * Calculate delivery fee based on distance between customer and vendor
 * @param distance Distance in kilometers
 * @returns Delivery fee in KES
 */
export function calculateDeliveryFee(distance: number): number {
  // Base fee
  const baseFee = 50;
  
  // Free delivery within 500m
  if (distance <= 0.5) {
    return 0;
  }
  
  // KES 50 for 500m - 1km
  if (distance <= 1) {
    return baseFee;
  }
  
  // KES 50 + KES 20 per additional km
  const additionalKm = distance - 1;
  const additionalFee = Math.ceil(additionalKm) * 20;
  
  return baseFee + additionalFee;
}

/**
 * Calculate distance between two points using Haversine formula
 * @param lat1 Customer latitude
 * @param lon1 Customer longitude
 * @param lat2 Vendor latitude
 * @param lon2 Vendor longitude
 * @returns Distance in kilometers
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return distance;
}

function toRad(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

interface DayHours {
  open?: string;
  close?: string;
  start?: string;
  end?: string;
  closed?: boolean;
}

interface OperatingHours {
  start?: string;
  end?: string;
  [day: string]: string | boolean | DayHours | undefined;
}

/**
 * Check if vendor is currently open based on operating hours
 * @param operatingHours JSON object with schedule (e.g., { "monday": { "open": "08:00", "close": "22:00" } })
 * @returns true if vendor is open now, false otherwise
 */
export function isVendorOpen(operatingHours: OperatingHours | null): boolean {
  if (!operatingHours) {
    // Default to always open if no hours specified
    return true;
  }

  const now = new Date();
  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const currentDay = dayNames[now.getDay()];
  
  // Check if vendor has hours for today
  const todayHours = operatingHours[currentDay];
  if (!todayHours || typeof todayHours === 'string' || typeof todayHours === 'boolean') {
    // Check for generic "start" and "end" format (legacy)
    if (operatingHours.start && operatingHours.end) {
      return isTimeInRange(now, operatingHours.start, operatingHours.end);
    }
    return false; // Closed if no schedule for today
  }

  const dayHoursObj = todayHours as DayHours;

  // Check if vendor is closed today
  if (dayHoursObj.closed === true) {
    return false;
  }

  // Check if current time is within operating hours
  const openTime = dayHoursObj.open || dayHoursObj.start;
  const closeTime = dayHoursObj.close || dayHoursObj.end;
  
  if (!openTime || !closeTime) {
    return true; // Default to open if hours not properly set
  }

  return isTimeInRange(now, openTime, closeTime);
}

/**
 * Check if current time is within a time range
 */
function isTimeInRange(now: Date, startTime: string, endTime: string): boolean {
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  
  const [startHour, startMin] = startTime.split(':').map(Number);
  const startMinutes = startHour * 60 + startMin;
  
  const [endHour, endMin] = endTime.split(':').map(Number);
  const endMinutes = endHour * 60 + endMin;
  
  // Handle overnight hours (e.g., 22:00 to 02:00)
  if (endMinutes < startMinutes) {
    return currentMinutes >= startMinutes || currentMinutes <= endMinutes;
  }
  
  return currentMinutes >= startMinutes && currentMinutes <= endMinutes;
}

/**
 * Calculate estimated delivery time based on distance
 * @param distance Distance in kilometers
 * @returns Estimated delivery time string (e.g., "15-20 min")
 */
export function calculateDeliveryTime(distance: number): string {
  // Base preparation time: 10 minutes
  const prepTime = 10;
  
  // Average speed: 20 km/h (accounting for traffic in urban areas)
  const avgSpeed = 20;
  const travelTime = (distance / avgSpeed) * 60; // Convert to minutes
  
  const totalTime = Math.ceil(prepTime + travelTime);
  
  // Round to nearest 5 minutes and create range
  const minTime = Math.floor(totalTime / 5) * 5;
  const maxTime = minTime + 5;
  
  return `${minTime}-${maxTime} min`;
}

/**
 * Calculate average rating from reviews
 * @param reviews Array of review objects with rating field
 * @returns Average rating (0-5) or vendor's default rating
 */
export function calculateAverageRating(
  reviews: Array<{ rating: number }>,
  defaultRating: number = 4.0
): number {
  if (!reviews || reviews.length === 0) {
    return defaultRating;
  }

  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  const average = sum / reviews.length;
  
  return Math.round(average * 10) / 10; // Round to 1 decimal place
}

/**
 * Format operating hours for display
 * @param operatingHours JSON object with schedule
 * @returns Formatted string (e.g., "Mon-Fri: 8:00 AM - 10:00 PM")
 */
export function formatOperatingHours(operatingHours: OperatingHours | null): string {
  if (!operatingHours) {
    return '24/7';
  }

  // Handle legacy format
  if (operatingHours.start && operatingHours.end) {
    return `${formatTime(operatingHours.start)} - ${formatTime(operatingHours.end)}`;
  }

  // Handle day-specific format
  const dayNames = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const schedule: string[] = [];
  
  let currentRange: { days: string[]; hours: string } | null = null;

  for (const day of dayNames) {
    const dayHours = operatingHours[day];
    if (!dayHours || typeof dayHours === 'string' || typeof dayHours === 'boolean') {
      if (currentRange) {
        schedule.push(formatDayRange(currentRange));
        currentRange = null;
      }
      continue;
    }

    const dayHoursObj = dayHours as DayHours;
    if (dayHoursObj.closed) {
      if (currentRange) {
        schedule.push(formatDayRange(currentRange));
        currentRange = null;
      }
      continue;
    }

    const openTime = dayHoursObj.open || dayHoursObj.start || '00:00';
    const closeTime = dayHoursObj.close || dayHoursObj.end || '23:59';
    const hours = `${formatTime(openTime)} - ${formatTime(closeTime)}`;
    
    if (!currentRange) {
      currentRange = { days: [day], hours };
    } else if (currentRange.hours === hours) {
      currentRange.days.push(day);
    } else {
      schedule.push(formatDayRange(currentRange));
      currentRange = { days: [day], hours };
    }
  }

  if (currentRange) {
    schedule.push(formatDayRange(currentRange));
  }

  return schedule.join(', ') || 'Hours not set';
}

function formatDayRange(range: { days: string[]; hours: string }): string {
  const dayAbbr = (day: string) => day.substring(0, 3).charAt(0).toUpperCase() + day.substring(1, 3);
  
  if (range.days.length === 1) {
    return `${dayAbbr(range.days[0])}: ${range.hours}`;
  }
  
  return `${dayAbbr(range.days[0])}-${dayAbbr(range.days[range.days.length - 1])}: ${range.hours}`;
}

function formatTime(time: string): string {
  const [hour, minute] = time.split(':').map(Number);
  const period = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  return `${displayHour}:${minute.toString().padStart(2, '0')} ${period}`;
}
