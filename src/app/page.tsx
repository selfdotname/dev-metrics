'use client'
import { MouseEvent, useState } from "react"
import { BiChevronLeftCircle, BiChevronRightCircle, BiFork, BiGitPullRequest, BiHourglass, BiStar } from "react-icons/bi"
import { BsLightning } from "react-icons/bs"
import { CgCodeSlash, CgSidebar, CgSidebarRight } from "react-icons/cg"
import { GoCommit, GoIssueOpened } from "react-icons/go"
import { PiGitFork } from "react-icons/pi"
import { RiIssuesFill } from "react-icons/ri"
import { Cell, Legend, Pie, PieChart, Tooltip } from "recharts"

const user_ = {
username: 'user1',
password: 'secret-password',
profile: {
  firstName: '',
  lastName: ''
},
settings: {
  theme: 'dark',
  notifications: false,
  apiKeys: ['key1', 'key2']
}
}
const dailyStats_ = [
{
  hours: 2,
  commits: 2,
  date: '2026-08-07',
  pullRequests: 4,
  contributions: 3,
  productivityScore: 450,
  languageStats: [
    {
      language: 'typescript',
      score: 80
    },
    {
      language: 'php',
      score: 15
    },
    {
      language: 'java',
      score: 5
    }
  ],
  frameworkStats: [
    {
      framework: 'react',
      score: 65
    },
    {
      framework: 'springboot',
      score: 1
    },
    {
      framework: 'next',
      score: 24
    }
  ],
  codeAnalytics: [
    {
      language: 'typescript',
      lines: 420
    },
    {
      language: 'java',
      lines: 175
    }
  ],
  codingTimeDistribution: [
    {
      time: '12am - 11am',
      count: 24
    },
    {
      time: '12pm - 11pm',
      count: 341
    }
  ]
},
{
  hours: 5,
  commits: 8,
  date: '2026-08-08',
  pullRequests: 3,
  contributions: 12,
  productivityScore: 720,
  languageStats: [
    {
      language: 'javascript',
      score: 55
    },
    {
      language: 'python',
      score: 30
    },
    {
      language: 'typescript',
      score: 15
    }
  ],
  frameworkStats: [
    {
      framework: 'node',
      score: 45
    },
    {
      framework: 'react',
      score: 35
    },
    {
      framework: 'django',
      score: 20
    }
  ],
  codeAnalytics: [
    {
      language: 'javascript',
      lines: 680
    },
    {
      language: 'python',
      lines: 420
    },
    {
      language: 'typescript',
      lines: 200
    }
  ],
  codingTimeDistribution: [
    {
      time: '12am - 11am',
      count: 180
    },
    {
      time: '12pm - 11pm',
      count: 390
    }
  ]
},
{
  hours: 3.5,
  commits: 5,
  date: '2026-08-09',
  pullRequests: 2,
  contributions: 7,
  productivityScore: 580,
  languageStats: [
    {
      language: 'python',
      score: 50
    },
    {
      language: 'go',
      score: 30
    },
    {
      language: 'typescript',
      score: 20
    }
  ],
  frameworkStats: [
    {
      framework: 'flask',
      score: 40
    },
    {
      framework: 'gin',
      score: 30
    },
    {
      framework: 'vue',
      score: 30
    }
  ],
  codeAnalytics: [
    {
      language: 'python',
      lines: 550
    },
    {
      language: 'go',
      lines: 320
    },
    {
      language: 'typescript',
      lines: 180
    }
  ],
  codingTimeDistribution: [
    {
      time: '12am - 11am',
      count: 210
    },
    {
      time: '12pm - 11pm',
      count: 195
    }
  ]
}
]
const github_ = {
  repos: [
    {
      name: 'owner1/ecommerce-backend',
      stars: 2400,
      forks: 938,
      pullHistory: [
        {
          devBranch: 'feature/payment-integration',
          targetBranch: 'main',
          title: 'Integrate Stripe payment gateway',
          commits: [
            {
              name: 'commit-1',
              lines: {
                added: 56,
                removed: 7
              },
              files: {
                added: 12,
                removed: 2
              }
            }
          ]
        }
      ],
      issues: [
        {
          title: 'UI not responsive to events',
          status: 'open',
          priority: 'high'
        }
      ]
    },
    {
      name: 'owner1/repo2',
      stars: 1800,
      forks: 456,
      pullHistory: [
        {
          devBranch: 'feature/auth',
          targetBranch: 'main',
          title: 'Add authentication middleware',
          commits: [
            {
              name: 'commit-1',
              lines: {
                added: 230,
                removed: 45
              },
              files: {
                added: 8,
                removed: 3
              }
            },
            {
              name: 'commit-2',
              lines: {
                added: 120,
                removed: 20
              },
              files: {
                added: 5,
                removed: 1
              }
            }
          ]
        },
        {
          devBranch: 'fix/caching',
          targetBranch: 'main',
          title: 'Fix caching issue with user sessions',
          commits: [
            {
              name: 'commit-1',
              lines: {
                added: 67,
                removed: 89
              },
              files: {
                added: 3,
                removed: 4
              }
            }
          ]
        }
      ],
      issues: [
        {
          title: 'Session timeout too short',
          status: 'closed',
          priority: 'medium'
        },
        {
          title: 'API rate limiting not working',
          status: 'open',
          priority: 'high'
        }
      ]
    },
    {
      name: 'owner2/dashboard-ui',
      stars: 5600,
      forks: 1234,
      pullHistory: [
        {
          devBranch: 'feature/dark-mode',
          targetBranch: 'develop',
          title: 'Implement dark mode theme',
          commits: [
            {
              name: 'commit-1',
              lines: {
                added: 450,
                removed: 120
              },
              files: {
                added: 15,
                removed: 5
              }
            },
            {
              name: 'commit-2',
              lines: {
                added: 80,
                removed: 10
              },
              files: {
                added: 3,
                removed: 0
              }
            },
            {
              name: 'commit-3',
              lines: {
                added: 35,
                removed: 15
              },
              files: {
                added: 2,
                removed: 2
              }
            }
          ]
        },
        {
          devBranch: 'feature/responsive',
          targetBranch: 'develop',
          title: 'Make dashboard mobile responsive',
          commits: [
            {
              name: 'commit-1',
              lines: {
                added: 890,
                removed: 340
              },
              files: {
                added: 20,
                removed: 8
              }
            }
          ]
        }
      ],
      issues: [
        {
          title: 'Charts not rendering on mobile devices',
          status: 'open',
          priority: 'high'
        },
        {
          title: 'Button hover states inconsistent',
          status: 'open',
          priority: 'low'
        },
        {
          title: 'Accessibility issues with screen readers',
          status: 'closed',
          priority: 'medium'
        }
      ]
    }
  ]
};  
const userTabs_ = ['overview', 'profile']
const gitTabs_ = ['repos']
const languages_ = [
  {
    language: 'typescript',
    color: '#3178C6'
  },
  {
    language: 'javascript',
    color: '#F7DF1E'
  },
  {
    language: 'python',
    color: '#3776AB'
  },
  {
    language: 'java',
    color: '#007396'
  },
  {
    language: 'php',
    color: '#777BB4'
  },
  {
    language: 'go',
    color: '#00ADD8'
  },
  {
    language: 'ruby',
    color: '#CC342D'
  },
  {
    language: 'rust',
    color: '#DEA584'
  },
  {
    language: 'csharp',
    color: '#239120'
  },
  {
    language: 'cpp',
    color: '#00599C'
  },
  {
    language: 'c',
    color: '#A8B9CC'
  },
  {
    language: 'swift',
    color: '#FA7343'
  },
  {
    language: 'kotlin',
    color: '#7F52FF'
  },
  {
    language: 'dart',
    color: '#0175C2'
  },
  {
    language: 'html',
    color: '#E34F26'
  },
  {
    language: 'css',
    color: '#1572B6'
  },
  {
    language: 'scss',
    color: '#CC6699'
  },
  {
    language: 'vue',
    color: '#4FC08D'
  },
  {
    language: 'react',
    color: '#61DAFB'
  },
  {
    language: 'angular',
    color: '#DD0031'
  },
  {
    language: 'svelte',
    color: '#FF3E00'
  }
];
const frameworks_ = [
{
  framework: 'react',
  color: '#61DAFB'
},
{
  framework: 'next',
  color: '#555555'
},
{
  framework: 'vue',
  color: '#4FC08D'
},
{
  framework: 'angular',
  color: '#DD0031'
},
{
  framework: 'svelte',
  color: '#FF3E00'
},
{
  framework: 'node',
  color: '#339933'
},
{
  framework: 'express',
  color: '#555555'
},
{
  framework: 'nestjs',
  color: '#E0234E'
},
{
  framework: 'springboot',
  color: '#6DB33F'
},
{
  framework: 'django',
  color: '#092E20'
},
{
  framework: 'flask',
  color: '#555555'
},
{
  framework: 'fastapi',
  color: '#009688'
},
{
  framework: 'gin',
  color: '#00ADD8'
},
{
  framework: 'echo',
  color: '#00ADD8'
},
{
  framework: 'laravel',
  color: '#FF2D20'
},
{
  framework: 'symfony',
  color: '#555555'
},
{
  framework: 'rails',
  color: '#CC0000'
},
{
  framework: 'phoenix',
  color: '#FD4F00'
},
{
  framework: 'flutter',
  color: '#02569B'
},
{
  framework: 'reactnative',
  color: '#61DAFB'
},
{
  framework: 'electron',
  color: '#47848F'
},
{
  framework: 'tensorflow',
  color: '#FF6F00'
},
{
  framework: 'pytorch',
  color: '#EE4C2C'
},
{
  framework: 'kubernetes',
  color: '#326CE5'
},
{
  framework: 'docker',
  color: '#2496ED'
},
{
  framework: 'graphql',
  color: '#E10098'
},
{
  framework: 'apollo',
  color: '#311C87'
},
{
  framework: 'tailwind',
  color: '#06B6D4'
},
{
  framework: 'bootstrap',
  color: '#7952B3'
},
{
  framework: 'materialui',
  color: '#007FFF'
},
{
  framework: 'chakra',
  color: '#319795'
},
{
  framework: 'antdesign',
  color: '#0170FE'
},
{
  framework: 'jquery',
  color: '#0769AD'
},
{
  framework: 'threejs',
  color: '#555555'
},
{
  framework: 'babylonjs',
  color: '#BB464B'
},
{
  framework: 'webpack',
  color: '#8DD6F9'
},
{
  framework: 'vite',
  color: '#646CFF'
},
{
  framework: 'jest',
  color: '#C21325'
},
{
  framework: 'cypress',
  color: '#17202C'
},
{
  framework: 'playwright',
  color: '#2EAD33'
}
];
export default function Page(){
  const [loginForm, setLoginForm] = useState({username: '', password: ''})
  const [isLogged, setIsLogged] = useState(false)
  const [isConnectedToGitHub, setIsConnectedToGitHub] = useState(false)
  const [tab, setTab] = useState(userTabs_[0])
  const [isSideBarOpen, setIsSideBarOpen] = useState(true)
  const [date, setDate] = useState(dailyStats_[0].date)

  function login() {
    const {username, password} = loginForm
    if(username == user_.username && password == user_.password)
      setIsLogged(true)
    else
      setIsLogged(false)
  }
  function connectToGitHub() {
    setIsConnectedToGitHub(true)
  }
  function disconnectGitHub() {
    if(!(userTabs_.includes(tab))) setTab(userTabs_[0])
    setIsConnectedToGitHub(false)
  }
  function pickTab(e: MouseEvent<HTMLDivElement>) {
    const tab = e.currentTarget.dataset.tab
    if(tab) setTab(tab)
  }
  function minimizeSideBar() {
    setIsSideBarOpen(prev => !prev)
  }
  function goForward() {
    const [, , day] = date.split('-')
    const d = new Date(date)
    d.setDate(Number(day) + 1)
    const [nextDate, ] = d.toISOString().split('T')
    setDate(nextDate)
  }
  function goBackward() {
    const [, , day] = date.split('-')
    const d = new Date(date)
    d.setDate(Number(day) - 1)
    const [nextDate, ] = d.toISOString().split('T')
    setDate(nextDate)
  }
  function logout() {
    setIsLogged(false)
    setIsConnectedToGitHub(false)
    setTab('overview')
  }

  return(
    <div className="flex h-dvh select-none overflow-hidden">
      {/* menu side bar */}
      <div className={`bg-[#0f0f0f] shrink-0 w-full overflow-hidden ${!isSideBarOpen ? 'max-w-15' : 'max-w-65'} transition-all duration-500 ease-in-out`}>
        {/* sidebar icon */}
        <div className="flex m-2">
          <div className="p-2 cursor-pointer rounded hover:bg-[#1f1f1f] active:bg-[#1f1f1f]"
          onClick={minimizeSideBar}>
            {isSideBarOpen ? 
              <CgSidebar size={24} />
            :
              <CgSidebarRight size={24} />
            }
          </div>
        </div>
        {/* tabs */}
        <div className={`${isSideBarOpen ? 'opacity-100': 'opacity-0'} transition-all duration-300 ease-in-out`}>
          <div className="m-2 text-xs text-white/60">User</div>
          {userTabs_.map(t => 
            <div className={`m-2 p-2 ${tab == t ? 'bg-[#1f1f1f]' : 'hover:bg-[#1f1f1f]'} cursor-pointer rounded capitalize`}
            data-tab={t}
            onClick={pickTab}>{t}</div>
          )}
          {isConnectedToGitHub && 
            <div className="m-2 text-xs text-white/60">GitHub</div>
          }
          {isConnectedToGitHub && gitTabs_.map(t => 
            <div className={`m-2 p-2 ${tab == t ? 'bg-[#1f1f1f]' : 'hover:bg-[#1f1f1f]'} cursor-pointer rounded capitalize`}
            data-tab={t}
            onClick={pickTab}>{t}</div>
          )}
          {!isConnectedToGitHub && 
            <button className="m-2 p-2 bg-white text-black cursor-pointer rounded text-sm whitespace-nowrap active:scale-98 transition-all duration-200 ease-in-out"
            onClick={connectToGitHub}>Connect to GitHub</button>
          }
          {isConnectedToGitHub && 
            <button className="m-2 p-2 bg-transparent border border-red-500/60 text-white hover:bg-red-500 active:bg-red-500 cursor-pointer rounded text-sm transition-all duration-500 ease-in-out whitespace-nowrap"
            onClick={disconnectGitHub}>Disconnect GitHub</button>
          }
          {isLogged && 
            <button className="m-2 p-2 bg-transparent border border-red-500/60 text-white hover:bg-red-500 active:bg-red-500 cursor-pointer rounded text-sm transition-all duration-500 ease-in-out whitespace-nowrap"
            onClick={logout}>Logout</button>
          }
        </div>
      </div>
      {/* main area */}
      <div className="grow overflow-auto h-full">
        {/* head */}
        <div className="flex flex-wrap items-center m-2 justify-between sticky top-2 bg-black/50">
          <div className="text-3xl font-bold antialiased">DevMetrics</div>
          {tab == 'overview' && 
            <div className="flex items-center gap-2">
              <BiChevronLeftCircle onClick={goBackward}
              className="cursor-pointer" />
              <div className="text-lg font-bold">{new Date(date).toDateString()}</div>
              <BiChevronRightCircle onClick={goForward}
              className="cursor-pointer" />
            </div>
          }
        </div>
        {/* body */}
        <div className="text-white/50 text-sm m-2 capitalize">{tab}</div>
        {(() => {
          switch(tab){
            case 'overview':
              return(
                <>
                  {/* hrs, commits, pull requests ... */}
                  <div className="flex flex-wrap bg-[#0f0f0f] m-2 gap-2">
                    <div className="m-2 grow">
                      <div className="text-sm text-white/50">Hours</div>
                      <div className="flex items-center gap-1">
                        <BiHourglass />
                        <div>{dailyStats_.find(d => d.date == date)?.hours} hrs</div>
                      </div>
                    </div>
                    <div className="m-2 grow">
                      <div className="text-sm text-white/50">Commits</div>
                      <div className="flex items-center gap-1">
                        <GoCommit />
                        <div>{dailyStats_.find(d => d.date == date)?.commits}</div>
                      </div>
                    </div>
                    <div className="m-2 grow">
                      <div className="text-sm text-white/50">Pull requests</div>
                      <div className="flex items-center gap-1">
                        <BiGitPullRequest />
                        <div>{dailyStats_.find(d => d.date == date)?.pullRequests}</div>
                      </div>
                    </div>
                    <div className="m-2 grow">
                      <div className="text-sm text-white/50">Most used programming language</div>
                      <div className="flex items-center gap-1">
                        <CgCodeSlash />
                        <div className="capitalize">{dailyStats_.find(d => d.date == date)?.languageStats.sort((a, b) => b.score - a.score)[0].language}</div>
                      </div>
                    </div>
                    <div className="m-2 grow">
                      <div className="text-sm text-white/50">Productivity score</div>
                      <div className="flex items-center gap-1">
                        <BsLightning />
                        <div>{dailyStats_.find(d => d.date == date)?.productivityScore}</div>
                      </div>
                    </div>
                  </div>
                  {/* pie charts */}
                  <div className="grid lg:grid-cols-2 flex-wrap">
                    <div className="bg-[#0f0f0f] p-4 rounded m-2">
                      <div className="text-xs text-white/50">Language Stats</div>
                      <div>
                        <PieChart width={400} height={300}>
                          <Pie
                          data={dailyStats_.find(d => d.date == date)?.languageStats.map(({language, score}) => ({name: language, value: score}))}
                          label>
                            {dailyStats_.find(d => d.date == date)?.languageStats.map((entry, index) => 
                              <Cell key={`cell-${index}`} fill={languages_.find(({language}) => language == entry.language)?.color} />
                            )}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </div>
                    </div>
                    <div className="bg-[#0f0f0f] p-4 rounded m-2">
                      <div className="text-xs text-white/50">Framework Stats</div>
                      <div>
                        <PieChart width={400} height={300}>
                          <Pie
                          data={dailyStats_.find(d => d.date == date)?.frameworkStats.map(({framework, score}) => ({name: framework, value: score}))}
                          label>
                            {dailyStats_.find(d => d.date == date)?.frameworkStats.map((entry, index) => 
                              <Cell key={`cell-${index}`} fill={frameworks_.find(({framework}) => framework == entry.framework)?.color} />
                            )}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </div>
                    </div>
                  </div>
                </>
              )
            case 'repos':
              return(
                <div className="m-2">
                  <div className="flex gap-4">
                    <div className="w-full max-w-75 shrink min-w-25 whitespace-nowrap overflow-hidden text-ellipsis">Repo name</div>
                    <div className="w-full max-w-25 shrink-0">Stars</div>
                    <div className="w-full max-w-25 shrink-0">Forks</div>
                    <div className="w-full max-w-25 shrink-0">Issues</div>
                  </div>
                  <div className="space-y-2">
                    {github_.repos.map(repo => 
                      <div className="p-2 group rounded hover:bg-[#0f0f0f] flex gap-4 cursor-pointer">
                        <div className="w-full max-w-75 shrink min-w-25 whitespace-nowrap overflow-hidden text-ellipsis text-white/50 group-hover:text-white">{repo.name}</div>
                        <div className="flex items-center gap-1 max-w-25 w-full shrink-0">
                          <BiStar />
                          <div>{repo.stars.toLocaleString()}</div>
                        </div>
                        <div className="flex items-center gap-1 max-w-25 w-full shrink-0">
                          <PiGitFork />
                          <div>{repo.forks.toLocaleString()}</div>
                        </div>
                        <div className="flex items-center gap-1 max-w-25 w-full shrink-0">
                          <GoIssueOpened />
                          <div>{repo.issues.length.toLocaleString()}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )
          }
        })()}
      </div>
      {/* login form */}
      {!isLogged && 
        <div className="absolute bg-black/80 backdrop-blur top-0 left-0 w-full h-full flex justify-center items-center">
          <div className="bg-[#0f0f0f] p-4 w-full max-w-75 rounded flex flex-col">
            <input type="text"
            placeholder="Username"
            className="p-4 grow border-0 outline-0 placeholder:text-sm"
            value={loginForm.username}
            onChange={e => setLoginForm(prev => ({...prev, username: e.target.value}))}/>
            <input type="password"
            placeholder="Password"
            className="p-4 grow border-0 outline-0 placeholder:text-sm"
            value={loginForm.password}
            onChange={e => setLoginForm(prev => ({...prev, password: e.target.value}))}/>
            <button className="p-2 bg-white text-black rounded text-sm cursor-pointer active:scale-98 transition-all duration-200 ease-in-out"
            onClick={login}>Log in</button>
          </div>
        </div>
      }
      {/* under construction label */}
      <div className="absolute bottom-0 left-0 w-full bg-size-[75px] bg-repeat"
      style={{backgroundImage: 'url("/black-and-yellow.svg")'}}>
        <div className="w-full bg-size-[75px] bg-repeat text-center bg-black/50 font-bold">Under construction</div>
      </div>
    </div>
  )
}