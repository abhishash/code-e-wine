
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { UAParser } from 'ua-parser-js';

const API_URL = process.env.API_URL;

const VisitorTracker = () => {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname === "/admin" || pathname.includes("/admin")) return;

    const trackVisitor = async () => {
      try {
        let visitorId = localStorage.getItem('visitorId');

        if (!visitorId) {
          visitorId = crypto.randomUUID();
          localStorage.setItem('visitorId', visitorId);
        }

        const parser = new UAParser();
        const result = parser.getResult();

        let device = 'Desktop';

        if (result.device.type === 'mobile') {
          device = 'Mobile';
        } else if (result.device.type === 'tablet') {
          device = 'Tablet';
        }

        await fetch(`${API_URL}/visitors/track`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            visitorId,
            page: pathname,
            referrer: document.referrer || 'Direct',
            browser: result.browser.name || 'Unknown',
            device,
            os: result.os.name || 'Unknown',
          }),
        });
      } catch (error) {
        console.error('Visitor tracking error:', error);
      }
    };

    trackVisitor();
  }, [pathname]);

  return null;
};

export default VisitorTracker;