import { routeMaps, getRouteMapByHost } from './routeMaps';

export const sendRouteMapEmail = async (visitorData: any, hostDepartment: string) => {
  try {
    const routeMap = getRouteMapByHost(hostDepartment);
    
    // Simulate email sending with console output
    console.log('==== Route Map Email ====');
    console.log(`To: ${visitorData.email}`);
    console.log(`Subject: Welcome to GITAM - Your Campus Route Map`);
    console.log('\nDear ' + visitorData.name + ',');
    console.log('\nWelcome to GITAM University! Here are your visit details:');
    console.log(`\nDate: ${new Date(visitorData.check_in).toLocaleDateString()}`);
    console.log(`Time: ${new Date(visitorData.check_in).toLocaleTimeString()}`);
    console.log(`Host: ${visitorData.host}`);
    console.log(`Purpose: ${visitorData.purpose}`);
    console.log('\nDirections to your destination:');
    routeMap.directions.forEach((direction: string) => console.log(`- ${direction}`));
    console.log('\nKey Landmarks:');
    routeMap.landmarks.forEach((landmark: string) => console.log(`- ${landmark}`));
    console.log('\nRoute Map Image:', routeMap.image);
    console.log('\nBest regards,\nGITAM Security Team');
    console.log('=====================');

    // Simulate successful email sending
    return { 
      success: true, 
      response: {
        status: 200,
        text: 'Demo email sent successfully'
      }
    };
  } catch (error) {
    console.error('Error sending route map email:', error);
    throw new Error('Failed to send route map email');
  }
};