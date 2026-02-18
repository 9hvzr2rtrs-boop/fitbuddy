import { PrismaClient, SkillLevel } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.message.deleteMany();
  await prisma.participation.deleteMany();
  await prisma.activity.deleteMany();
  await prisma.interest.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();

  const users = await Promise.all([
    prisma.user.create({
      data: {
        email: 'alex@fitbuddy.app',
        name: 'Alex Runner',
        profile: {
          create: {
            bio: 'Morning runs + functional training',
            city: 'San Francisco',
            latitude: 37.7749,
            longitude: -122.4194,
            goals: ['build endurance', 'social workouts'],
            personalityTags: ['motivator', 'chill'],
            skillLevel: SkillLevel.INTERMEDIATE,
            availability: { weekdays: ['06:00-08:00', '18:00-20:00'] },
            interests: { create: [{ name: 'running' }, { name: 'gym' }] }
          }
        }
      }
    }),
    prisma.user.create({
      data: {
        email: 'sam@fitbuddy.app',
        name: 'Sam Lifter',
        profile: {
          create: {
            bio: 'Love strength training and padel.',
            city: 'San Francisco',
            latitude: 37.7849,
            longitude: -122.4094,
            goals: ['build muscle'],
            personalityTags: ['competitive'],
            skillLevel: SkillLevel.ADVANCED,
            availability: { weekdays: ['17:00-21:00'] },
            interests: { create: [{ name: 'gym' }, { name: 'padel' }] }
          }
        }
      }
    })
  ]);

  await prisma.activity.create({
    data: {
      title: 'Sunset 5km Run',
      description: 'Easy pace run with coffee after',
      sport: 'running',
      startsAt: new Date(Date.now() + 1000 * 60 * 60 * 4),
      endsAt: new Date(Date.now() + 1000 * 60 * 60 * 5),
      latitude: 37.776,
      longitude: -122.417,
      locationName: 'Mission Dolores Park',
      maxParticipants: 8,
      skillLevel: SkillLevel.INTERMEDIATE,
      creatorId: users[0].id,
      chatRoomId: 'room-sunset-run',
      participants: {
        create: [{ userId: users[0].id }, { userId: users[1].id }]
      }
    }
  });
}

main().finally(() => prisma.$disconnect());
