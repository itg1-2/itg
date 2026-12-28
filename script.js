// ============================================================
// HOW TO ADD A NEW ARTICLE — READ THIS FIRST!
// ============================================================
// 1. Open this file (script.js) on GitHub.
//    - Go to your repo on github.com
//    - Click on "script.js" in the file list
//    - Click the pencil (edit) icon in the top-right corner
//
// 2. Find the "articles" array below. It starts with:
//       const articles = [
//    and ends with
//       ];
//
// 3. To add a new article, paste a new block like this
//    INSIDE the brackets, before the final ];
//    Make sure there's a comma after the previous article.
//
//    TEMPLATE — copy and fill in your details:
//
//    {
//      title: "Your Headline Goes Here",
//      tag: "News", // News, Analysis, or Deep Dive
//      excerpt: "Short 1-2 sentence preview shown on the card.",
//      date: "May 9, 2026",
//      author: "Andrew Vincenti",
//      content: `
//        <p>First paragraph of your article.</p>
//        <p>Second paragraph.</p>
//        <p>Keep adding as many paragraphs as you need.</p>
//      `
//    },
//
// 4. RULES (important!):
//    - Title, tag, excerpt, date, author go inside "double quotes"
//    - The content field uses BACKTICKS (`) not quotes — that's the
//      key to the left of the 1 on your keyboard
//    - Wrap each paragraph in <p> and </p> tags
//    - Put a comma after every closing } of an article block
//    - Do NOT delete the opening [ or closing ];
//
// 5. When done, scroll to the bottom of the GitHub page,
//    type a short description like "Add Raptors article",
//    and click "Commit changes". The site updates automatically!
//
// ============================================================

const articles = [

  // ── ARTICLE 1 ───────────────────────────────────────────
  // To add more articles, copy the block below and paste it
  // right after this one (still inside the [ ] brackets).


{
    title: "A Christmas Miracle: The Karl-Anthony Towns Contract Is A Much-Needed Win For The Knicks",
    tag: "Deep Dive",
    excerpt: "The star center inked a $220 million deal over the next four years, a $56 million discount from the max contract he was eligible for.",
    date: "December 26, 2026",
    author: "Andrew J. Vincenti",
    image: "images/KAT All-Star.jpg",

    charts: [
        {
            id: "kat-double-doubles",
            type: "bar",

            data: {
                labels: [
                    ["Clingan", "POR"],
                    ["Zubac", "IND"],
                    ["Young", "WAS"],
                    ["Şengün", "HOU"],
                    ["Kessler", "LAL"],
                    ["Sabonis", "SAC"],
                    ["Davis", "WAS"],
                    ["Giannis", "MIA"],
                    ["Jokić", "DEN"],
                    ["Wemby", "SAS"],
                    ["Towns", "NYK"]
                ],

                datasets: [{
                    data: [13, 13, 14, 15, 18, 18, 18, 20, 21, 25, 29],

                    backgroundColor: [
                        "#D83A43",
                        "#FDBB30",
                        "#002B5C",
                        "#CE193B",
                        "#552583",
                        "#633A91",
                        "#002B5C",
                        "#98002E",
                        "#0E2240",
                        "#25282A",
                        "#F58426"
                    ],

                    borderWidth: 0,
                    borderRadius: 0,
                    barPercentage: 0.85,
                    categoryPercentage: 0.90
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                scales: {
                    x: {
                        grid: {
                            display: false
                        },

                        ticks: {
                            autoSkip: false,
                            maxRotation: 0,
                            minRotation: 0,
                            color: "#17365E",

                            font: {
                                family: "Georgia",
                                size: 12,
                                weight: "bold"
                            }
                        }
                    },

                    y: {
                        beginAtZero: true,
                        max: 32,

                        ticks: {
                            stepSize: 5,
                            color: "#625E54",

                            font: {
                                family: "Georgia",
                                size: 12
                            }
                        },

                        grid: {
                            color: "#DAD4C9"
                        }
                    }
                },

                plugins: {
                    legend: {
                        display: false
                    },

                    tooltip: {
                        callbacks: {
                            label: ctx => ctx.raw + " double-doubles"
                        }
                    }
                }
            },

            plugins: [{
                id: "kat-double-double-labels",

                afterDatasetsDraw(chart) {
                    const ctx = chart.ctx;
                    const meta = chart.getDatasetMeta(0);

                    const numberColors = [
                        "#FFFFFF",
                        "#002D62",
                        "#FF6378",
                        "#FFFFFF",
                        "#FDB927",
                        "#D6D6D8",
                        "#FF6378",
                        "#F9A01B",
                        "#FEC524",
                        "#C4CED4",
                        "#17365E"
                    ];

                    ctx.save();

                    meta.data.forEach((bar, i) => {
                        ctx.font = "bold 19px Georgia";
                        ctx.fillStyle = numberColors[i];
                        ctx.textAlign = "center";
                        ctx.textBaseline = "top";

                        ctx.fillText(
                            chart.data.datasets[0].data[i],
                            bar.x,
                            bar.y + 10
                        );
                    });

                    ctx.restore();
                }
            }]
        },

        {
            id: "kat-career-bpm",
            type: "line",

            data: {
                labels: [
                    "15–16",
                    "16–17",
                    "17–18",
                    "18–19",
                    "19–20",
                    "20–21",
                    "21–22",
                    "22–23",
                    "23–24",
                    "24–25",
                    "25–26",
                    "26–27"
                ],

                datasets: [{
                    data: [
                        2.1,
                        4.7,
                        5.1,
                        5.9,
                        7.7,
                        4.5,
                        4.9,
                        2.9,
                        2.5,
                        3.6,
                        3.3,
                        6.8
                    ],

                    borderColor: "#17365E",
                    borderWidth: 3,
                    tension: 0,
                    fill: false,

                    pointStyle: [
                        "circle",
                        "circle",
                        "rectRot",
                        "circle",
                        "circle",
                        "circle",
                        "rectRot",
                        "circle",
                        "circle",
                        "rectRot",
                        "circle",
                        "circle"
                    ],

                    pointRadius: [
                        5, 5, 9, 5, 5, 5,
                        9, 5, 5, 9, 5, 6
                    ],

                    pointBackgroundColor: [
                        "#17365E",
                        "#17365E",
                        "#E5B23B",
                        "#17365E",
                        "#17365E",
                        "#17365E",
                        "#E5B23B",
                        "#17365E",
                        "#17365E",
                        "#E5B23B",
                        "#D96620",
                        "#D96620"
                    ],

                    pointBorderColor: "#17365E",
                    pointBorderWidth: 1.5,

                    segment: {
                        borderColor: ctx =>
                            ctx.p1DataIndex >= 9
                                ? "#D96620"
                                : "#17365E",

                        borderDash: ctx =>
                            ctx.p1DataIndex === 11
                                ? [5, 4]
                                : []
                    }
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                layout: {
                    padding: {
                        top: 18,
                        right: 12
                    }
                },

                scales: {
                    x: {
                        grid: {
                            display: false
                        },

                        ticks: {
                            autoSkip: false,
                            maxRotation: 0,
                            minRotation: 0,
                            color: "#17365E",

                            font: {
                                family: "Georgia",
                                size: 12
                            }
                        }
                    },

                    y: {
                        min: 0,
                        max: 9,

                        ticks: {
                            stepSize: 2,
                            color: "#625E54",

                            font: {
                                family: "Georgia",
                                size: 12
                            }
                        },

                        grid: {
                            color: "#DAD4C9"
                        },

                        title: {
                            display: true,
                            text: "BOX PLUS/MINUS",
                            color: "#17365E",

                            font: {
                                family: "Georgia",
                                weight: "bold"
                            }
                        }
                    }
                },

                plugins: {
                    legend: {
                        display: false
                    },

                    tooltip: {
                        callbacks: {
                            label: ctx => {
                                const allNBA = [2, 6, 9];

                                return allNBA.includes(ctx.dataIndex)
                                    ? [
                                        "BPM: " + ctx.raw,
                                        "All-NBA Third Team"
                                    ]
                                    : "BPM: " + ctx.raw;
                            }
                        }
                    }
                }
            },

            plugins: [{
                id: "kat-bpm-labels",

                afterDatasetsDraw(chart) {
                    const ctx = chart.ctx;
                    const meta = chart.getDatasetMeta(0);

                    ctx.save();

                    meta.data.forEach((point, i) => {
                        ctx.font = "bold 13px Georgia";

                        ctx.fillStyle = i >= 9
                            ? "#D96620"
                            : "#17365E";

                        ctx.textAlign = "center";
                        ctx.textBaseline = "bottom";

                        ctx.fillText(
                            chart.data.datasets[0].data[i].toFixed(1),
                            point.x,
                            point.y - 12
                        );
                    });

                    ctx.restore();
                }
            }]
        },

        {
            id: "kat-salary-bpm",
            type: "scatter",

            data: {
                datasets: [{
                    data: [
                        ["Brunson", "NYK", 39.137281, 1.0, "#006BB6", 10, -9],
                        ["SGA", "OKC", 68.325600, 5.8, "#007AC1", 12, -10],
                        ["Dončić", "LAL", 53.784000, 8.1, "#552583", -12, -12],
                        ["Cunningham", "DET", 53.817156, 5.5, "#C8102E", -12, 12],
                        ["Mitchell", "CLE", 68.221328, 2.6, "#860038", 12, -10],
                        ["George", "BOS", 52.896235, 2.7, "#007A33", -12, -10],
                        ["Towns", "NYK", 55.000000, 6.8, "#F58426", -26, -13],
                        ["Brown", "PHI", 57.078728, 0.0, "#006BB6", -10, 13],
                        ["Booker", "PHX", 66.628589, 1.7, "#E56020", -12, 4],
                        ["Embiid", "PHI", 62.748000, 0.8, "#006BB6", 12, 9],
                        ["Davis", "WAS", 58.456566, 4.4, "#C8102E", 12, -6],
                        ["Tatum", "BOS", 62.786682, 6.7, "#007A33", 12, -7],
                        ["Giannis", "MIA", 58.456566, 8.7, "#98002E", 12, -10],
                        ["Jokić", "DEN", 55.224526, 6.9, "#0E2240", 24, -13],
                        ["Curry", "GSW", 57.928000, 13.3, "#1D428A", 12, -10]
                    ].map(([name, team, x, y, color, dx, dy]) => ({
                        name,
                        team,
                        x,
                        y,
                        color,
                        dx,
                        dy
                    })),

                    pointBackgroundColor: ctx => ctx.raw?.color,
                    pointBorderColor: "#F7F2E8",
                    pointBorderWidth: 1,

                    pointRadius: ctx =>
                        ["Towns", "Jokić"].includes(ctx.raw?.name)
                            ? 3.7
                            : 5,

                    pointHoverRadius: 8,
                    pointHitRadius: 12
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                scales: {
                    x: {
                        min: 35,
                        max: 75,

                        title: {
                            display: true,
                            text: "LATEST CONTRACT AAV ($M)",
                            color: "#17365E",

                            font: {
                                family: "Georgia",
                                size: 13,
                                weight: "bold"
                            }
                        },

                        ticks: {
                            stepSize: 5,
                            color: "#625E54",

                            font: {
                                family: "Georgia"
                            },

                            callback: value => "$" + value + "M"
                        },

                        grid: {
                            color: "#DAD4C9"
                        }
                    },

                    y: {
                        min: -1,
                        max: 15,

                        title: {
                            display: true,
                            text: "2026–27 BOX PLUS/MINUS",
                            color: "#17365E",

                            font: {
                                family: "Georgia",
                                size: 13,
                                weight: "bold"
                            }
                        },

                        ticks: {
                            stepSize: 2,
                            color: "#625E54",

                            font: {
                                family: "Georgia"
                            }
                        },

                        grid: {
                            color: "#DAD4C9"
                        }
                    }
                },

                plugins: {
                    legend: {
                        display: false
                    },

                    tooltip: {
                        callbacks: {
                            title: items => {
                                const p = items[0].raw;
                                return p.name + " (" + p.team + ")";
                            },

                            label: ctx => [
                                "AAV: $" + ctx.raw.x.toFixed(1) + "M",
                                "BPM: " + ctx.raw.y.toFixed(1)
                            ]
                        }
                    }
                }
            },

            plugins: [{
                id: "kat-salary-labels",

                afterDatasetsDraw(chart) {
                    const ctx = chart.ctx;
                    const meta = chart.getDatasetMeta(0);
                    const data = chart.data.datasets[0].data;

                    ctx.save();

                    meta.data.forEach((point, i) => {
                        const p = data[i];
                        const kat = p.name === "Towns";

                        if (kat) {
                            ctx.beginPath();

                            ctx.arc(
                                point.x,
                                point.y,
                                10,
                                0,
                                Math.PI * 2
                            );

                            ctx.strokeStyle = "#F58426";
                            ctx.lineWidth = 2;
                            ctx.stroke();
                        }

                        if (
                            Math.abs(p.dx) > 16 ||
                            Math.abs(p.dy) > 14
                        ) {
                            ctx.beginPath();

                            ctx.moveTo(point.x, point.y);

                            ctx.lineTo(
                                point.x + p.dx + (p.dx < 0 ? 4 : -4),
                                point.y + p.dy
                            );

                            ctx.strokeStyle = kat
                                ? "#F58426"
                                : "#9A958A";

                            ctx.lineWidth = 0.8;
                            ctx.stroke();
                        }

                        ctx.font = kat
                            ? "bold 15px Georgia"
                            : "13px Georgia";

                        ctx.fillStyle = kat
                            ? "#B95312"
                            : "#17365E";

                        ctx.textAlign = p.dx < 0
                            ? "right"
                            : "left";

                        ctx.textBaseline = "middle";

                        ctx.fillText(
                            kat ? "Towns · 6.8" : p.name,
                            point.x + p.dx,
                            point.y + p.dy
                        );
                    });

                    ctx.restore();
                }
            }]
        }
    ],

    content: `

        <p>Knicks fans got an early present on Christmas Eve, as news broke that star center Karl-Anthony Towns finally inked a four-year deal worth $220 million. Contract negotiations stalled earlier, with the two parties struggling to come to terms, only exacerbated by tensions surrounding the team’s lack of a White House visit after their 2026 championship run.</p>

        <p>But as Towns has looked like the Orange and Blue’s most reliable option this season, averaging 21.1 points, a league-high 13.4 rebounds, and four assists per game on a career-best true shooting percentage, the pressure only built for the Knicks’ front office to finalize a deal. But with a new contract that now makes Towns one of the ten highest paid players in the league, the question arises: Is New York’s big man really worth $220 million?</p>

        <h2>The Double-Double Machine:</h2>

        <p>What makes Towns’ game so reliable has been his ability to affect the game in multiple facets. While earlier in his career, the big man was known for his scoring and shooting, in his current role as a secondary creator, Towns has expanded his game to make an impact in other ways.</p>

        <p>This season has been one of Towns’ less productive scoring seasons strictly in terms of points per game, but the New Jersey native has made up for it with his work on the glass. Towns has led the entire NBA in rebounds per game with 13.4, beating out star bigs like Victor Wembanyama, Anthony Davis, and Giannis Antetokounmpo. Towns’ rebounding effort, combined with his consistent scoring, has led him to notch a double-double in all 29 games he has played in so far this season. The mark not only leads the league, it is approaching historic territory.</p>

        <div style="
            background:#F7F2E8;
            border-top:5px solid #17365E;
            padding:20px;
            margin:30px 0;
        ">

            <h3 style="
                font-family:'Barlow Condensed',sans-serif;
                font-size:30px;
                font-weight:800;
                color:#17365E;
                margin:0 0 8px;
            ">
                DOUBLE-DOUBLE LEADERS
            </h3>

            <p style="
                font-family:Georgia,serif;
                font-size:15px;
                color:#48443D;
                margin:0 0 20px;
            ">
                2026–27 NBA season
            </p>

            <div style="overflow-x:auto;">
                <div style="min-width:740px;height:390px;">
                    <canvas id="itg-chart-kat-double-doubles"></canvas>
                </div>
            </div>

            <p style="
                font-family:Georgia,serif;
                font-size:12px;
                color:#625E54;
                margin:12px 0 0;
            ">
                Source: Edgehalla. Statistics through December 25, 2026.
            </p>

        </div>

        <p>Since the NBA-ABA merger, Towns is now tied with Kareem Abdul-Jabbar for the second-most consecutive double-doubles to start the season, only trailing Bill Walton, who set the record with 34 back in the 1976-77 season. In a season where the Knicks have needed every possession they can get, with only five teams shooting a lower field-goal percentage than them this season, Towns’ effort on the glass has made a real difference in what has been a tough season for the Orange and Blue.</p>

        <h2>Is KAT Having A Career Year:</h2>

        <p>While giving a long-term $220 million contract to a center on the wrong side of the 30 may not seem like the smartest move from the front office, Towns’ play has more than justified his colossal contract. Not only has he proven that his scoring and rebounding rank him amongst the best frontcourt players in the league, Towns has also continued to step up his play even as he ages.</p>

        <div style="
            background:#F7F2E8;
            border-top:5px solid #17365E;
            padding:20px;
            margin:30px 0;
        ">

            <h3 style="
                font-family:'Barlow Condensed',sans-serif;
                font-size:30px;
                font-weight:800;
                color:#17365E;
                margin:0 0 8px;
            ">
                TOWNS’ CAREER BPM
            </h3>

            <p style="
                font-family:Georgia,serif;
                font-size:15px;
                color:#48443D;
                margin:0 0 16px;
            ">
                Box Plus/Minus by season
            </p>

            <div style="
                display:flex;
                flex-wrap:wrap;
                gap:18px;
                font-family:Georgia,serif;
                font-size:12px;
                margin-bottom:16px;
                color:#17365E;
            ">

                <span>
                    <span style="color:#17365E;">━━</span>
                    Minnesota Timberwolves
                </span>

                <span>
                    <span style="color:#D96620;">━━</span>
                    New York Knicks
                </span>

                <span>
                    <span style="color:#E5B23B;font-size:17px;">◆</span>
                    All-NBA Third Team
                </span>

            </div>

            <div style="overflow-x:auto;">
                <div style="min-width:680px;height:350px;">
                    <canvas id="itg-chart-kat-career-bpm"></canvas>
                </div>
            </div>

            <p style="
                font-family:Georgia,serif;
                font-size:12px;
                color:#625E54;
                margin:12px 0 0;
                line-height:1.5;
            ">
                Source: Basketball-Reference. The 2026–27 season reflects
                a pre-Christmas snapshot through 28 games.
            </p>

        </div>

        <p>The twelfth-year big man has made three All-NBA teams throughout his career, but this season, his Box Plus/Minus has been higher than it was in any of those years. The only season in which his Box Plus/Minus was higher was his 2019-2020 campaign when injuries kept Towns to just a 35-game sample size in an already shortened 64-game season.</p>

        <p>Though Towns has posted seasons with more impressive scoring output, he is currently posting career highs in field-goal and true shooting percentage, while also averaging the most rebounds per game he has in his career. Not to mention the Knicks’ center is averaging four or more assists per game for just the fourth time in his career and posting a career-best defensive rating that ranks fifth in the entire league, while shooting over 38 percent from behind the arc.</p>

        <p>With his all-around improvement, including becoming an elite presence on the glass and defensive end, Towns is making the effort to fit alongside Jalen Brunson, a clear sign of his commitment to the future of the team and its system. A player of Towns’ caliber that is committed to winning and willing to make the needed adjustments is going to get paid, it was only a matter of who was going to be the team to ink the contract.</p>

        <h2>Room For Improvement:</h2>

        <p>But for as great as Towns has been this season for a struggling Knicks team, there are still some issues holding him back from reaching the top tier of the NBA’s stars.</p>

        <p>Most notably, Towns’ scoring output this season, while nothing to scoff at, has been far from elite. Towns is averaging the fourth-fewest points per game of his career with just 21.1 points per game, a mark that ranks outside the top 20 in the league. While that is partially due to playing alongside a ball-dominant guard in Brunson, Towns has also struggled to take the driver’s seat when the team needs him to.</p>

        <p>As the season continues to spiral, with the Knicks now boasting a losing record as Brunson shoots a career-low from the field, Towns has not stepped up to help carry the scoring load as many would expect. Instead, Towns is averaging the fewest field-goal attempts per game of his career. That issue was put on blast in the Knicks’ 107-100 loss to the Cavaliers, a game in which the team needed somebody to step up in the absence of Brunson, yet Towns attempted just 12 field goals all game.</p>

        <p>Towns’ historic issue of poor decision making on the court has continued to plague him this season. His 2.8 turnovers per game is a high mark for a big man, especially in comparison to his four assists per game, but the biggest issue for the big man has been staying out of foul trouble.</p>

        <p>The New York star has averaged over three personal fouls per game, consistently finding himself in foul trouble, exposing the Knicks’ weak frontcourt depth. The issue was especially prevalent in the team’s Christmas Day matchup against the San Antonio Spurs, where Towns, who was essential to the effort of guarding Victor Wembanyama, fouled out because he repeatedly kept fouling Wembanyama on jump shot attempts.</p>

        <h2>Is Towns Worth The Money:</h2>

        <p>Despite his hesitancy to step up, Towns has more than proved his worth so far this season. Few players, especially big men, possess the ability to affect the game in as many ways as Towns can. When looking at Towns’ production, he is on par with, if not outright outproducing, players with similar or larger contracts than his.</p>

        <div style="
            background:#F7F2E8;
            border-top:5px solid #17365E;
            padding:20px;
            margin:30px 0;
        ">

            <h3 style="
                font-family:'Barlow Condensed',sans-serif;
                font-size:30px;
                font-weight:800;
                color:#17365E;
                margin:0 0 8px;
            ">
                THE PRICE OF PRODUCTION
            </h3>

            <p style="
                font-family:Georgia,serif;
                font-size:15px;
                color:#48443D;
                margin:0 0 20px;
            ">
                Average annual contract value and Box Plus/Minus
                among selected NBA stars
            </p>

            <div style="overflow-x:auto;">
                <div style="min-width:680px;height:430px;">
                    <canvas id="itg-chart-kat-salary-bpm"></canvas>
                </div>
            </div>

            <p style="
                font-family:Georgia,serif;
                font-size:12px;
                color:#625E54;
                margin:12px 0 0;
                line-height:1.5;
            ">
                Source: Basketball-Reference and reported NBA contract terms.
                Contract values represent the average annual value of each
                player’s most recently agreed contract or extension,
                including player options. Future cap-dependent salaries are
                projected. BPM statistics reflect the December 2026
                pre-Christmas snapshot.
            </p>

        </div>

        <p>It is not hard to see why the numbers are so favorable to Towns and why the Knicks decided to pay him the big bucks. Towns can dominate down low, stretch the floor, clean the glass better than anybody in the league, and defend the paint at a truly elite level, all while opening up the floor for his teammates and serving as the perfect complement to his co-star. Any team that is looking to make a championship push would benefit from having a player like Towns.</p>

        <p>Fortunately for the floundering Knicks, in a season that has been marked by disappointment thus far, the Towns signing has been a much-needed Christmas surprise.</p>

    `
},
  
       {

      title: "Captain Clutch has gone missing as Knicks’ rollercoaster season is back on the downhill",
      tag: "Analysis",
      excerpt: "New York’s latest loss to the worst team in the conference extends its losing streak to four, as star guard Jalen Brunson has struggled in crunch time.",
      date: "December 3, 2026",
      author: "Andrew J. Vincenti",
      image: "images/captain_clutch_image.jpg",
      charts: [
        {
          id: "brunson-q4-drop",
          type: "bar",

          data: {
            labels: ["2026 Playoffs", "2026-27 Regular Season"],
            datasets: [{
              label: "Fourth-quarter points per game",
              data: [10, 4.4],
              backgroundColor: ["#F58426", "#006BB6"],
              borderRadius: 7,
              borderSkipped: false,
              barThickness: 34
            }]
          },

          plugins: [{
            id: "itg-bar-value-labels",
            afterDatasetsDraw(chart) {
              const { ctx } = chart;

              chart.data.datasets.forEach((dataset, datasetIndex) => {
                const meta = chart.getDatasetMeta(datasetIndex);

                meta.data.forEach((bar, index) => {
                  const value = dataset.data[index];

                  ctx.save();
                  ctx.fillStyle = "#FFFFFF";
                  ctx.font = "bold 13px Arial";
                  ctx.textAlign = "left";
                  ctx.textBaseline = "middle";
                  ctx.fillText(Number(value).toFixed(1), bar.x + 10, bar.y);
                  ctx.restore();
                });
              });
            }
          }],

          options: {
            indexAxis: "y",
            layout: {
              padding: { right: 35 }
            },
            plugins: {
              legend: { display: false },
              tooltip: {
                callbacks: {
                  label: function(context) {
                    return " " + Number(context.raw).toFixed(1) + " points per game";
                  }
                }
              }
            },
            scales: {
              x: {
                beginAtZero: true,
                max: 12,
                grid: {
                  color: "rgba(255,255,255,0.09)"
                },
                ticks: {
                  color: "#AAB4BE",
                  stepSize: 2
                },
                title: {
                  display: true,
                  text: "Fourth-quarter points per game",
                  color: "#AAB4BE"
                }
              },
              y: {
                grid: { display: false },
                ticks: {
                  color: "#F3F4F6",
                  font: { size: 12, weight: "600" }
                }
              }
            }
          }
        }
      ],
      content: `
      <p>These days it is hard to know what to expect from the Orange and Blue. The Knicks opened the season dropping their first three games before rallying to win six of the next seven. The team then faced another two-game setback before rifling off a six-game winning streak and rising to the third seed in the conference.<p>
      <p>But as of late, the Knicks are back in the trenches. A four-game losing streak, all to Eastern Conference opponents, now has the Knicks sitting at the sixth seed and on the verge of falling into play-in territory. New York’s latest losses have been particularly suspect, collapsing in the fourth quarter to blow a 17-point lead against Chicago before losing by double digits to the last-seeded Milwaukee Bucks.<p>
      <p>The Knicks’ season has been marked by unpredictability. Questions surrounding who will see the floor on a night-to-night basis and what type of production the team will get from its lead star have fueled the Knicks’ up-and-down start to their championship defense.<p>
      <p>The Disappearance of Captain Clutch:<p>
      <p>Last season, if there was anything the Knicks could rely on, it was that Jalen Brunson was going to show up when it mattered. Brunson took home Clutch Player of the Year, averaged the most points per game in the postseason, and when it mattered most, scored 45 of the team’s 94 points in the closeout Game 5 to hoist the Larry O’Brien.<p>
      <p>But this season, Captain Clutch hasn’t shown the same reliability, especially in the clutch.<p>
      <p>While Brunson’s season averages of 26 points, 6 assists, and 3 rebounds per game are essentially identical to his numbers last season, when he was named to his third All-NBA Second Team, his efficiency this season has taken a steep dip. The New York star is averaging the second-most field goal attempts per game in his career this season, yet his field goal percentage sits below 43 percent, solidly below the league average of 46 percent this season.<p>
      <p>Brunson has had solid stretches throughout the season, including winning Eastern Conference Player of the Week back in the first week of November, but as of late, the New York star has struggled to find his rhythm. In the Knicks’ recent four-game slide, Brunson has shot a combined 5-for-22 from beyond the arc across the four contests, averaged a -8.5 Box Plus-Minus, and recorded just 13 points on 18 shots in the team’s most recent loss to Milwaukee.<p>
      <p>But the most notable drop-off for Brunson has been his performance in the clutch. A stretch of the game in which Brunson has made a name for himself has seemed to be the superstar’s kryptonite this season. During the 2026 playoff run, Brunson was unstoppable in the fourth quarter, averaging nearly 10 points per game, while shooting over 50 percent from both the field and from beyond the arc. But to start the 2027 season, Captain Clutch’s numbers in the fourth have completely dropped off, down to just 4.4 points per game while shooting under 35 percent from the field and under 30 percent from three.<p>
      <div style="background:#101C2C; padding:24px; border-radius:12px; margin:28px 0; color:#FFFFFF;">
        <div style="font-size:12px; letter-spacing:1.5px; color:#F58426; font-weight:700; text-transform:uppercase; margin-bottom:8px;">
          The Fourth-Quarter Drop-Off
        </div>

        <h3 style="margin:0 0 8px; font-size:22px; color:#FFFFFF;">
          Where did Captain Clutch go?
        </h3>

        <p style="font-size:13px; color:#AAB4BE; margin-bottom:20px;">
          Jalen Brunson's fourth-quarter scoring compared to last postseason.
        </p>

        <div style="height:230px; position:relative;">
          <canvas id="itg-chart-brunson-q4-drop"></canvas>
        </div>

        <div style="border-top:1px solid rgba(255,255,255,0.15); margin-top:18px; padding-top:16px; display:flex; justify-content:space-between; align-items:center; gap:12px;">
          <div>
            <div style="font-size:11px; color:#AAB4BE; text-transform:uppercase;">Scoring decline</div>
            <div style="font-size:27px; font-weight:700; color:#F58426;">≈56%</div>
          </div>
          <div style="font-size:12px; color:#AAB4BE; text-align:right; max-width:190px;">
            From nearly 10 to 4.4 fourth-quarter points per game.
          </div>
        </div>
      </div>
      <p>Brunson’s lack of production when it matters most is reflected in the win column, as in clutch games, which are classified as games in which the score comes within a five-point margin in the final five minutes, the Knicks have posted a subpar 5-8 record.<p>
      <p>If the Knicks’ lead star can’t find a way to step up when it matters the most, the team will have slim odds of being the first back-to-back champions this decade.<p>
      <p>The Injury Bug and Changing Rotations:<p>
      <p>While not entirely to blame, the Knicks have been undermined by the injury bug to start the year. Key rotation pieces like Miles McBride, Andre Drummond, OG Anunoby, Josh Hart, Jose Alvarado, and Jordan Clarkson have all missed at least three games due to injury with the last three all missing at least five.<p>
      <p>Between injuries and coaching decisions, the Knicks’ lineups have been changing all season. Through the first 22 games, the Knicks have featured five different starting lineups, yet only two of their five-man lineups have logged over 100 possessions so far this season. So far this season, 17 different players have logged minutes, while 13 have appeared in at least 10 games. New York’s lineups have essentially been a revolving door this season.<p>
      <p>Perhaps the biggest issue, however, is how poorly the main starting five of Brunson, Bridges, Hart, Anunoby, and Towns have been. In the 12 games they have started together, the team has gone just 6-6 with a net rating of -9.9, a mark that will not cut it if the team has aspirations of hoisting the Larry O’Brien again.<p>
      <p>A Potential Silver Lining:<p>
      <p>While the Knicks are going through a rough patch right now, hope is certainly not lost. The team has been able to find its stride throughout the season, having two streaks of putting together at least four consecutive wins, which helped them to hold the third seed just over a week ago.<p>
      <p>The recent four-game slide has largely been a product of injury. Anunoby was absent in the team’s narrow loss to Miami and has been slow to recover in the games since, Towns was out for the most recent game against the Bucks, and Hart missed two games during the stretch as well.<p>
      <p>Beyond health, Mikal Bridges has finally looked back in form after a rough start to the season, scoring over 15 points in four of the last five games. While Brunson has had a tumultuous start to the season, his box score stats have held strong, and he is bouncing back after coming into the season still recovering from surgery on his shooting wrist in the summer.<p>
      <p>Meanwhile, Towns and Landry Shamet have been having some of the best seasons of their careers so far. Towns has arguably been the team’s best player, averaging 21.5 points per game, while leading the NBA in rebounds with a monstrous 13.3 per game and even tacking on over four assists per contest as well. While Towns has proved to be an all-around force, Shamet has thrived in his 3-and-D role, as he has scorched the nets to start the season, shooting nearly 50 percent from the field and over 45 percent from beyond the arc.<p>
      <p>If Towns can continue to produce at an All-NBA rate while Brunson returns to form and the team is back in full health, the Knicks remain a legitimate championship threat, which they’ve shown in flashes so far this season. The Orange and Blue have winnable games against the Wizards and Hornets coming up before they take on true threats in a rematch against Miami and a showdown against the Rockets. Whether the Knicks can rise to the challenge will be a true test of whether they still have the championship pedigree they proved back in June.<p>
      `  
}, 

     {

      title: "The Knicks Look Far From Championship Form to Start the Season. But Why?",
      tag: "Analysis",
      excerpt: "Coming off a dominant championship, the Knicks have opened the season 2-4.",
      date: "November 1, 2026",
      image: "images/Championship_Form.png",
      author: "Andrew J. Vincenti",
      content: `
      <p>The Knicks’ title defense has started off on the wrong foot. After a dominant 16-3 playoff run where the Knicks set records for their net rating and point differential, the Knicks have opened the 2026-27 campaign with a 2-4 record.<p>
      <p>Beyond the record itself, the Knicks’ actual play on the court has raised cause for concern. The team’s two wins haven’t been particularly convincing, needing double-digit comebacks to edge out a Pistons team without Jalen Duren and a Bulls team that boasts a point differential of -15.8. Their losses have arguably only been more concerning. The Knicks made their name last playoffs with their composure in the clutch, but that clutch factor has disappeared in their three close losses to contenders in Boston and Philadelphia so far. Not to mention the fourth quarter choke to a Magic squad playing without Paolo Banchero.<p>
      <p>In both their wins and losses, the Knicks have ranged from looking mediocre to flat out bad, rather than the world beaters that they looked like in the postseason. But that raises the question, what happened, and can it be fixed?<p>
      <p>Shortened Offseason Affecting The Stars:<p>
      <p>While the Knicks were able to deliver their fans a Larry O’Brien for the first time in over half a century, it came at the cost of losing over a month to rest and prepare for the upcoming season. The team has looked sluggish to start and the lack of time to rest and recoup in the offseason has certainly contributed, and the players have no issue admitting it.<p>
      <p>“We all feel the fatigue. We've got to fight through it,” forward Josh Hart told the media. “Six games in, we have to find a way to make sure we get our bodies ready to play every day.”<p>
      <p>The Knicks key rotation players have all looked affected. No starter outside of Karl-Anthony Towns is shooting above 40% from the field so far, and McBride and Shammet have also failed to eclipse that mark. OG Anunoby has struggled to find any consistency on the offensive end, Mikal Bridges has scored under seven points in over half of his games so far, Hart has started the season averaging the fewest points per game since his second season in the league, and only five bench units average fewer points than the Orange and Blue’s.<p>
      <p>But perhaps the biggest damper to the team has been the struggles of Jalen Brunson.<p>
      <p>The Disappearance of Captain Clutch:<p>
      <p>While Brunson’s box score of 25 points and 5 assists may not set off any alarms, he has looked shaken to start the season. He is shooting under 40% from the field, just 32% from beyond the arc, and for someone known as Captain Clutch he has disappeared repeatedly in crunch time.<p>
      <p>Brunson has only scored over four points in the fourth quarter twice this season, and in four games against Eastern Conference contenders, facing the Sixers twice and the Celtics and Pistons once, Brunson has shot a combined 5/19 from the field.<p>
      <p>The All-NBA guard has simply not looked himself this season, from poor showings down the stretch to looking bothered by Kentavious Caldwell Pope in the NBA Cup game. But Brunson’s struggles may only be short lived, as the reigning Finals MVP has been recovering from surgery  on his shooting wrist that he underwent over the offseason. The shortened offseason thrusted a still recovering Brunson back into action, but he has now confirmed he feels fully healthy again, giving real hope for his return to form.<p>
      <p>The Knicks Are Not Playing Their Brand of Ball:<p>
      <p>The struggles from the individual players has only been exacerbated by the team turning its back on the principles that made them successful in the playoffs. The Knicks’ dominant playoff style was defined by ball movement, aided by KAT taking on a larger playmaking role, uptempo pace, and suffocating defense. That playstyle is practically unrecognizable now.<p>
      <p>“We have too many guys trying to iso, and the other four guys are sitting there staring at the ball for a whole possession, and we're burping up bad shots,” Head Coach Mike Brown said of the team.<p>
      <p>The offense has been completely stagnant, as the pace has dropped to second to last in the league as opposed to being first in the postseason, and the assist ratio dropped from being the third highest in the postseason to being below average this season. The result has been a team that isn’t creating good looks, shooting the third worst field goal percentage in the league.<p>
      <p>While the Knicks offense has been the main culprit of the disappointing start to the year, the defense has dropped from being an elite unit last season to hovering around the middle of the league in defensive rating.<p>
      <p>Are the Title Hopes Still Alive:<p>
      <p>Despite the rough start, it's not time to hit the panic button just yet. The Knicks have honestly been just a few shots away from starting the season off 5-1, if not 6-0, and that's with a shortened offseason and their best player coming back from surgery.<p>
      <p>Karl-Anthony Towns has been dominant all-around, serving as the only consistent offensive option, cleaning up the glass, and even carrying over his strong defensive efforts from the postseason. Meanwhile, Drummond has shown real flashes off the bench, dominating the glass despite inconsistent minutes.<p>
      <p>The team’s rebounding has been a real bright spot, ranking top five in the league, and once the shots start to fall, the extra possessions will really start to make a difference. Despite the fatigue, the energy from Towns, Hart, and Drummond has been impactful and can hopefully spark some life into the team.<p>
      <p>But the Knicks still have several issues to address. Brown and the team will have to find a way to turn around a team that has struggled with a stagnant offense, poor shooting across the rotation, and a lack of reliability from its star. If the Knicks have proven anything though, it's that there is no obstacle too big for them to bounce back from.<p>
      `  
}, 

   {

      title: "6 Storylines to Watch for the Knicks 2026-27 Season",
      tag: "Analysis",
      excerpt: "From an upcoming title defense to filling a front court void, the Knicks are entering the season with plenty to prove.",
      date: "October 18, 2026",
      image: "images/6_storylines.png",
      author: "Andrew J. Vincenti",
      content: `
      <p>With the 2026-27 season just a day away, here are the six biggest storylines to watch out for throughout the season.<p>
      <p>1.The Knicks Title Defense:<p>
      <p>The obvious storyline for the Knicks heading into the season is their upcoming title defense. After years of being fringe contenders and suffering through playoff heartbreaks with Brunson at the helm, the Knicks finally broke through, making it to the Finals and winning it all in one go. But not only did the Knicks win, they dominated, setting new postseason records for both point and net rating differential in playoff history.<p>
      <p>Now the question arises - can the Knicks do it again? In the current NBA landscape, hoisting the Larry O’Brien in two straight seasons has proved to be as challenging as ever, as the league has had eight different champions in the past eight seasons. Fresh off of a championship, the Knicks are now the team to beat, making every matchup even tougher. But the challenge should be welcomed, as the Knicks look to prove their postseason dominance is the new standard and not just a flash in the pan.<p>
      <p>2.Brunson MVP Campaign:<p>
      <p>Before the postseason, Brunson was certainly regarded as a very good point guard and player in the league, but few were putting him in the conversation of being truly one of the league’s few truly elite players. Many doubted if he was a true “1A” that could lead a team to the top, but fast-forward to now and he has a Finals MVP under his belt, as well as several ESPY Awards, including Best Championship Performance, Best NBA Player, and Best Athlete in Men’s Sports.<p>
      <p>Brunson became one of just a handful of guards in NBA history to lead a team to an NBA Championship, as the question has expanded to where Brunson placed not just in the league, but amongst all-time point guards. While Brunson has proved to be a true playoff riser, he has not been able to reproduce this level of production for a full 82 game season. Brunson has never made an All-NBA first team and the Knicks have hovered around the 50-win mark during his time in the Big Apple. An MVP is one of the few awards not in Brunson’s trophy case, and an iconic regular season campaign from Captain Clutch can truly propel him into the upper echelon of not only all-time great point guards, but the best players to ever grace the hardwood.<p>
      <p>3.The Contract Drama:<p>
      <p>News has been circulating surrounding the Knicks’ impending free agents, namely Karl-Anthony Towns and Josh Hart. Whether the Knicks retain key championship pieces for the foreseeable is enough of a storyline, but how rumors and contract drama affect the locker room and the upcoming season will be an even more immediate issue.<p>
      <p>While Towns told the media that head coach Mike Brown immediately addressed the ongoing contract negotiations in a team practice to emphasize understanding and team unity, only time will tell how tensions will play out alongside the ups and downs of an 82-game season.<p>
      <p>4.KAT’s Playoff Playmaking:<p>
      <p>A highlight of the Knicks’ historic postseason run was Towns stepping up as facilitator to help the Knicks to the highest offensive rating in the postseason. Towns made the leap from three assists per game in the regular season to five assists per game in the postseason, emerging as a secondary facilitator behind Brunson. The Knicks big man accepted his role as a playmaker, taking under 10 shots per game, something he has never done in any regular season or postseason of his career.<p>
      <p>Towns’ willingness to sacrifice shots to set up his teammates added a new dynamic that made the offense so lethal. Whether he will remain in his pass-first playoff role or come back to shooting around 15 shots per game as he has done throughout his career will be a question for Coach Brown. But in a contract year with ownership refusing seemingly undervaluing its starting center’s production, Towns may not be as willing to be a selfless facilitator as he was during the championship run.<p>
      <p>5.OG Anunoby’s All-Star Leap:<p>
      <p>With OG Anunoby’s iconic tip-in to cement a legendary Finals Performance and playoff run propelling him into media superstardom, it is easy to forget the 29-year-old small forward has never even made an All-Star team. Anunoby is coming off of a season where he averaged a respectable but modest 16.7 points per game, a mark on par with respectable rookies like VJ Edgecomb and bonafide role players like Ryan Rollins.<p>
      <p>But in the playoffs, Anunoby was playing at a new level, averaging 20 points per game, connecting on nearly half of his three-point attempts, and still providing elite, lockdown defense. While Anunoby has already clinched multiple All-Defensive selections, if he can tap into his elevated postseason form, he may finally be able to add an All-Star selection to his trophy case as well.<p>
      <p>6.Filling the Mitch Void:<p>
      <p>While the Knicks were fortunate to hang on to almost all of their championship core, owner James Dolan refused to dip into the second apron to re-sign Mitchell Robinson, who ultimately signed with the rival Boston Celtics. While Robinson has averaged just 36 games played over the past three seasons on limited minutes, when he’s on the court, his presence on the glass and protecting the rim is undeniable.<p>
      <p>To fill the void, the Knicks picked up Andre Drummond, who has posted strong flashes in the postseason, especially on the boards, but he has historically been a shaky defender. While Towns has been much improved recently, he has historically been a liability on the defensive end and has had troubles staying out of foul trouble, which could force a declining Drummond into playing crucial minutes. The front court depth and defense could prove to be a major source of concern for a Knicks team looking to be the first team to repeat this decade.<p>
      <p>Looking Ahead:<p>
      <p>As the Knicks head into the 2026-27 season with as much momentum as ever, there is plenty to look forward to at the Garden.<p>   
      `  
}, 
  
   {

      title: "“It don’t look good”:  Karl-Anthony Towns and the Knicks are $76 million apart in contract negotiations",
      tag: "Analysis",
      excerpt: "In the Knicks’ 2026 championship run, Towns proved he was worth more than the box score. James Dolan, desperate to avoid the second apron, won’t pay him like it.",
      date: "October 12, 2026",
     image: "images/KAT_Contract.jpg",
      author: "Andrew J. Vincenti",
      content: `
      <p>While the smell of champagne still lingers in the New York Knicks locker room, the defending NBA champions are already being faced with a tough decision before the 2026-27 season has even begun.<p>
      <p>The Knicks have begun discussions with star center Karl-Anthony Towns, who becomes a free agent in the summer of 2027, regarding contract negotiations. While re-signing Brunson’s co-star coming off of a championship season should be a no-brainer, when asked about contract negotiations, the Knicks big man grimly stated “It don’t look good.”<p>
      <p>At the moment, Towns is eligible to receive a four-year $276 million contract and has told the media that he is willing to take a team-friendly discount to keep the championship core together. However, the Knicks' reported current offer of four years, $200 million seems to be a steeper markdown than Towns is willing to accept.<p>
      <p>The argument for keeping Towns should be a straightforward one. When you have a perennial All-Star center in an era dominated by elite big men who has also played in over 70 games in both his seasons donning Orange and Blue, trying to retain him should be a top priority. In the Knicks’ championship run, Towns only further proved his value, as the seven-foot floor spacer emerged as a legitimate facilitating threat, making the jump to averaging nearly five per game, while also helping on the other end by slowing down opposing centers like Joel Embiid, Evan Mobley, and most notably Victor Wembanyama.<p>
      <p>But even with a strong first two years with the Knicks, Towns hasn’t convinced ownership and even many of the Knicks faithful that he is worth a contract worth $70 million per year. In fairness, Towns is certainly not worth a contract that would make him the highest paid player in the league per annual salary, but Towns also is not demanding that. The Knicks’ starting center has stated multiple times he is willing to take a discount on his upcoming contract to keep the core together. So the question must be asked, why hasn’t team management already inked a contract?<p>
      <p>For anybody familiar with Knicks owner James Dolan, seeing Knicks management lowballing Towns right after a championship run should come as no surprise. The Knicks are certainly in a precarious financial situation in terms of the salary cap. The Orange and Blue are nearly $10 million above the first apron and just $3 million under the second apron, and re-signing Towns to  a historic contract would undoubtedly plunge them firmly into the second apron, potentially limiting their trade options and even harming their first round draft position if they remain in the second apron for too many seasons.<p>
      <p>Beyond the financial and trade restrictions, ownership and many fans raise questions about Towns’ value to the team. In the playoffs, while Towns grew as a facilitator, his scoring impact practically vanished. After averaging 20 points per game in the regular season, Towns' average plummeted to just 15 points per game in the postseason. Across the Eastern Conference and NBA Finals, Towns cracked the 20-point mark just one time, including a 2-point performance in the closeout Game 5 of the NBA Finals. For fans and ownership, Towns disappearing when it mattered most and forcing Brunson to carry the scoring load left a bad impression going into contract talks.<p>
      <p>Beyond his questionable playoff scoring, Towns has the historical reputation of being a liability on defense, his three point shooting took a dip this past regular season, and he often forces the Knicks to delve into their rotation through his reckless play that keeps him in foul trouble. For a player with so many question marks, how can you justify such an expensive contract?<p>
      <p>The answer for paying Towns ultimately comes down to two main reasons. First, Towns is far more valuable than the box score could ever show. Secondly, when it comes to constructing a roster, management should follow the simple saying - if it ain’t broke, don’t fix it.<p>
      <p>While Towns certainly underwhelmed as a scorer in the postseason, he more than proved his value on both ends of the floor. Towns proved he was a winner this postseason, sacrificing shots to help set up plays for Brunson, Bridges, and Anunoby, while also being essential to the Knicks’ floor spacing that allowed them to be so lethal on the offensive end. Towns also more than shed his label as a defensive liability this postseason, locking down elite front courts to help the Knicks on their dominant postseason stretch. There is no better testament to Towns’ impact than the fact that he had the best +/- of any player in the postseason since 1971. Quite simply, the Knicks could not have hoisted Larry O’Brien without Towns’ historic level of impact.<p>
      <p>But to make it quite simple, the Knicks should re-sign Towns simply because he was a meaningful part of a championship team. If last year’s roster proved that not only could they win a championship, but they could do it in historic fashion that rivals the greatest teams we have ever seen, why mess that up? The Knicks have clear championship chemistry, and Towns’ floor spacing, facilitating, size, and defense play an important part in what the team just accomplished. If the organization was willing to part ways with key rotation players and five first-round picks for Mikal Bridges, why do they now draw the line at sacrificing mid-level exceptions and draft capital to retain Towns? Ultimately, Dolan is making a major mistake by being more worried about the flexibility to sign new players and maintain draft position than he is about actually maintaining the roster that took the Knicks to the mountaintop.<p>
      `  
}, 

  {

      title: "A Double Standard Dilemma: The Kawhi Leonard Scandal shows the NBA has a Superstar Problem",
      tag: "Analysis",
      excerpt: "While the Clippers faced suspensions and lost draft picks, the player in the middle of it all got away with a slap on the wrist.",
      date: "September 18, 2026",
      image: "images/1_kawhi_leonard_2019_(cropped).jpg",
      author: "Andrew J. Vincenti",
      content: `
      <p>With the recent conclusion of the NBA’s Investigation into the Los Angeles Clippers and Kawhi Leonard circumventing the salary cap through no-show endorsement deals, the NBA needed to make a statement. Both the Clippers and Leonard had blatantly violated the league’s rules and anything less than laying the hammer down would simply set the precedent that other teams can do the same.<p>
      <p>An Iron Fist For The Clippers:<p>
      <p>When it came to dealing with the Clippers organization, Commissioner Adam Silver delivered a historic level of punishment. The organization was fined $30 million, owner Steve Ballmer was suspended from team activities for a year, the team is now under a five year monitoring program, and the Clippers also have to sacrifice five first round picks starting in 2029. Silver severely punished the Clippers financially, temporarily pushed the owner out of the league, hampered the team’s ability to compete in the future, and is monitoring the organization to make sure this doesn’t happen again.<p>
      <p>Silver did what he needed to do as commissioner. He punished the Clippers for violating the rules and sent a message that no other team will go unpunished for circumventing league rules.<p>
      <p>But punishing the Clippers is only half the story. When it came to punishing Kawhi Leonard, the NBA had a slightly different approach.<p>
      <p>A Slap On The Wrist For Kawhi:<p>
      <p>The ultimate punishment given to Kawhi Leonard for blatantly violating the league’s salary cap rules was… a $700 thousand fine? While to those of us who are not multi-millionaire athletes, that kind of fine is bankrupting, to Kawhi Leonard it is a mere slap on the wrist. With Kawhi’s current salary, worth over $50 million per year, it will take him not even two full games to pay back his fine.<p>
      <p>While the NBA hammered the Clippers ownership with suspensions, eight-figure fines, and the loss of valuable draft capital that affects their ability to compete in the long-term, Kawhi Leonard got away with a fine that takes him 54 minutes and 46 seconds of game time to make back. You would think the two parties committed vastly different crimes rather than co-conspirators that worked hand-in-hand to try and pull off one of the biggest scandals in recent NBA history.<p>
      <p>The Double Standard Dilemma Is Nothing New:<p>
      <p>While the blatant unfairness and double standards are problematic enough, the biggest issue is the precedent that it sets and what that means for the integrity of the league moving forward.<p>
      <p>The NBA sent its message loud and clear. If you are an irrelevant player or a franchise, don’t even think about violating the NBA’s rules. We are seeing it now with the Clippers, and we have seen it before with the suspension of Terry Rozier and indefinite ban of Jontay Porter.<p>
      <p>But on the other end, when it comes to dealing with the league’s biggest stars, the NBA seems to have a soft spot. Of course, Leonard got off with a mild reprimand, but this is not an isolated incident. The NBA’s Collective Bargaining Agreement strictly prohibits public trade demands, yet James Harden got off with a fine and no suspension after publicly demanding a trade even calling President of Basketball Operations Darryl Morey a “liar.” It was the same story with Anthony Davis, who got off with a $50,000 fine and no suspension after a very public display to force his way out of New Orleans and to the Lakers including wearing the infamous “That’s All Folks” shirt.<p>
      <p>But one of the most egregious examples of preferential star treatment was the NBA’s handling of Giannis Antetokounmpo’s Kalshi partnership. After peddling rumors and publicly going back and forth about his upcoming decision of whether to stay in Milwaukee, Antetokounmpo announced his partnership with Kalshi a day after the end of the NBA trade deadline. One of the league’s biggest stars very clearly stoked trade rumors that manipulated a betting market that saw over $23 million being traded to create promotion for his partnership. With the ongoing controversy regarding betting in the NBA, it would be expected that the NBA would reprimand Antetokounmpo and possibly even launch an investigation into something that very well could have been a crime. But instead, Silver defended the NBA’s golden child and his right to partner with sports-betting companies.<p>
      <p>The Kawhi-Leonard ruling is emblematic of a very real issue in the NBA. There is a clear double-standard that exists for superstars that are essential to the league’s product, which only emboldens them to violate league rules and raises real questions about the integrity of the NBA as a whole.<p>
      `  
}, 

  {

      title: "The Parity Paradox: Is too much Parity Killing the NBA?",
      tag: "Deep Dive",
      excerpt: "With eight new teams hoisting the Larry O’Brien in the past eight seasons, the NBA is turning its back on what made it successful in the first place.",
      date: "August 29, 2026",
      image: "images/Bird_Magic 16-9.png",
      author: "Andrew J. Vincenti",
      content: `
      <p>The day was July 6, 2018. DeMarcus Cousins, a perennial All-Star center, signed with the Golden State Warriors and the fan reaction was unanimous league wide - the season was already over. Back then, a seventh-grade me was contemplating whether it was even worth it to watch the NBA anymore. The league had just seen four straight Warriors-Cavaliers Finals showdowns with the post-2016 Warriors, with the addition of Kevin Durant, simply playing at a level that was so far above any other team in the NBA. The lack of parity was threatening to ruin the NBA, with each season feeling like a foregone conclusion from the start.</p>
      <p>But nobody could predict the trend that started in that very 2018-19 season. Eight straight years with eight different teams hoisting the Larry O’Brien, a variety of teams making it to the finals, and every season feeling like the title was anybody's to have. Seventh-grade me would be ecstatic. The NBA has been saved. But sitting here now, with my New York Knicks having been the most recent benefactor of the most wide open landscape in league history, I feel just as uncertain about the NBA’s future as I did eight years before.</p>
      <p>Many, understandably, celebrate the competition and parity that has not only been restored, but taken to heights we have never seen before. But the NBA may just be turning its back on what made the league successful in the first place.</p>
      <p>The NBA has two jobs in terms of what it must deliver to its fans. It has to make things fair and, of course, make things entertaining. This new level of extreme parity only hurts the NBA’s efforts to accomplish these goals, especially in the long run.</p>
      <p>Is Parity Truly Fair?:</p>
      <p>In terms of fairness, this new level of parity feels like it can’t possibly be a bad thing. But I would argue it's an example of the league over-inserting itself attempting to keep a competitive balance. On July 1st, 2023 the NBA enacted its new Collective Bargaining Agreement (CBA), setting the framework for how the league functions, and perhaps most notably, introducing the Second Apron.</p>
      <p>The Second Apron creates a salary threshold that, if a team surpasses, introduces strict penalties, like major trade restrictions, limited free agency options, and even the loss of draft picks for a team that is in the Second Apron for three seasons in a five year span. This new Second Apron, combined with the 2017 CBA’s introduction of the supermax contract for All-NBA players has essentially made it impossible for teams to naturally develop and hold onto their cores.</p>
      <p>While the Second Apron is designed to prevent teams from buying their way to a championship through elite talent, in effect, it has actually punished good management. Having two supermax contracts on one team already brings a team halfway to the Second Apron, and even working around a supermax and max contract is difficult, making it nearly impossible for teams that drafted well to hold onto their talent.</p>
      <p>The threat of the Second Apron has caused many teams that should be perennial contenders to only move further away from a championship. The Boston Celtics, who struck gold in drafting Jaylen Brown and Jayson Tatum in back-to-back drafts, had to trade their former Finals MVP. Not because Brown was underperforming, but simply because their roster, consisting of mostly home-grown talent, was costing enough to threaten their ability to be flexible and compete in the future. Even a team like the Denver Nuggets, who have just one super max contract in Nikola Jokic, didn’t have the money to re-sign a guy like Peyton Watson.</p>
      <p>The new CBA made its rules to stop a team like the Warriors superteam, which added a legitimate Superstar in Kevin Durant on top of a team that already had an MVP and just set a new league record for wins in a season. Fans didn’t just dislike that the Warriors were good, the issue was that the team felt so unnatural and inorganic. But the new Second Apron hasn’t really stopped superteams, as the Philadelphia 76ers now have a starting five that rivals the late 2010s Warriors, yet it has punished organizations for drafting well, stopping teams from reaping the rewards of the rosters they built from the ground up.</p>
      <p>The new CBA is meant to instill fairness, but is it really fair for the NBA to intervene and essentially punish good drafting and management?</p>
      <p>Is Parity Even Entertaining?:</p>
      <p>But what concerns me the most is how extreme parity affects the entertainment perspective of the NBA. Ultimately, we as fans watch the NBA as much for the narrative as we do for the actual game. While nobody wants to watch the same Finals matchup four years in a row like we had during the Golden State dynasty, what many of us overlooked at the time is that the NBA depends on repeat champions for its narrative.</p>
      <p>Ultimately the league is at its best when there is a good story. The most memorable eras and moments in the NBA are not ones marked by tremendous parity. Watching LeBron come back and beat the Warriors in 2016 was such an iconic moment because of the rivalry that began in the Finals the year before. The image of Kobe jumping on top of the scorer’s table after beating the Celtics in the 2010 NBA Finals is etched into all NBA fans minds because of the bitter loss in the 2008 Finals against the very same Celtics squad.</p>
      <p>The NBA only grew into the brand it is today on the back of the intense Magic-Bird rivalry of the 1980s. That rivalry only exists because the Lakers and Celtics kept meeting each other in the Finals throughout the decade. It is these rivalries that fuel narratives and give the game a heightened sense of meaning. The NBA is a league fueled by continuous narrative.</p>
      <p>Looking at the NBA’s Finals viewership over time only confirms the idea. Viewership hit a historic peak in the late 1990s when Jordan and the Bulls won three straight championships, with two of them coming against the same opponent in the Utah Jazz. If parity was the ultimate source of entertainment, watching the same player and same team essentially win every single year should attract little viewership. But instead the league reached record viewership levels with Jordan and the Bulls providing a continuous narrative that fueled the feeling that the NBA Finals were must-watch TV. Die hard fans tuned in to watch if any team could dethrone the juggernaut while casual fans looked to witness historic dominance.</p>
      <p>The next most viewed era, the 2015-2017 Cavaliers-Warriors era, again testifies to the success of periods defined by continuity and rivalry, not by immense parity. While viewership dipped in 2018 and 2019 as the repetition grew old and the Warriors were simply too far ahead of the competition, the historic trend is quite clear - rivalry and narrative are what fuel viewership. In fact this parity era of the NBA has produced some of the least-watched Finals series, with the 2020-2025 series accounting for six of the eight least-viewed finals series.</p>
      <p>Looking back, we remember the league in eras. The Magic-Bird era, the Jordan era, the Kobe-Shaq era, the LeBron Heat era, the Warriors-Cavaliers era. But when you look back on the last eight years, what is there to really remember? There are no true sustained rivalries, no superstar that won enough to create an all-time legacy, and ultimately no overarching narrative to remember this era by. The viewership only reflects the mounting disinterest in a product with no consistent storyline.</p>
      <p>Is There Hope For The Future?</p>
      <p>Although perhaps this past season presents a saving grace. The 2026 NBA Finals viewership is a tremendous outlier from the Finals before it, ranking on par with the highs of the 2015-2017 NBA Finals. The truth is, the NBA lucked into some incredible narrative.</p>
      <p>In the Eastern Conference, the Knicks had climbed back to the mountain top after an over-half-century-long Championship drought, which had been extended an extra year with the heartbreaking loss to the Indiana Pacers the year before. Out West, the Spurs were led by an emerging superstar in Victor Wembanyama who just took down the Oklahoma City Thunder in a rivalry born entirely out of Wembanyama’s historic pettiness rather than the NBA’s proactivity. This set up a historic rematch of the 1999 NBA Finals, a series in which Jalen Brunson’s own father lost to the very same team.</p>
      <p>The surge in viewership was seemingly inevitable. The narrative was just too perfect. An emerging, alien-sized superstar matching up against an overlooked, undersized guard looking to avenge his dad’s brutal Finals loss. Not to mention it featured the biggest market in basketball. Of course, this is a narrative born out of pure coincidence but it's an incredibly valuable insight for the NBA.</p>
      <p>Despite what fans said in 2018, parity does not drive people to seats. A feeling of a structured narrative across multiple seasons, one that fuels rivalries and legacies is what drives entertainment. The 2026 NBA Finals is only further testament to that. Perhaps this most recent Finals can be a wake up call for what the NBA should prioritize in their next CBA.<p>
      `  
}, 

{

      title: "What We Can Learn From The Knicks’ 2026 Championship Run?",
      tag: "Deep Dive",
      excerpt: "With the league in an arms race for the 2027 title, looking back at last season’s champions may be the blueprint for hoisting the next Larry O’Brien.",
      date: "August 8, 2026",
      image: "images/What_Learn.png",
      author: "Andrew J. Vincenti",
      content: `
      <p>The Knicks won the 2026 NBA Championship for the first time in over half a century when just two months ago they were viewed as a dark horse contender and started an NBA arms race. With the NBA crowning a different champion every year for the past eight seasons, the Knicks are just the latest testament that any team can win a title with the right pieces and some good fortune.</p>
      <p>Teams are firing off moves to bridge the gap between themselves and Larry O’Brien. The Heat gutted their roster for Giannis, the Sixers traded for Jaylen Brown and acquired LeBron, the Timberwolves pounced on Lamelo Ball, and the Raptors (probably) reunited with Kawhi. For teams vying to be the next one to reach the promise land, studying the most recent champions might hold the key to success.</p>      
      <p>Finding Star Specialists:</p>  
      <p>The trend of teams abandoning stacking star talent in favor of finding “stars in their role” has been permeating the NBA well before the Knicks won a championship, especially after the implementation of the debilitating second apron penalties in the 2024 offseason. Teams have discovered that talent on paper does not matter as much as that talent actually being maximized on the court.</p>
      <p>Recent superteams like the LeBron-Davis-Westbrook Lakers trio, the Durant-Booker-Beal Suns trio, and even the Durant-Irving-Harden trio have all fallen short of a championship despite their plethora of talent. Meanwhile the Knicks, who don’t even have a player on the All-NBA first team, just won it all.</p>
      <p>The Orange and Blue have shown that carefully building a team around their star may be the blueprint to winning it all. The front office went out to pair the undersized Brunson with an elite pair of 3-D wings in Og Anunoby and Mikal Bridges to make up for their star's defensive limitations, brought in a big man co-star in Towns that not only shares the scoring load but also opens up the floor with his playmaking, and even brought in Brunson’s college teammates that he has proven he can win with. The Knicks ultimately won a championship because they prioritized cohesive roster construction and chemistry rather than simply amassing talent.</p>
      <p>The rest of the NBA has followed suit, as unproven or “net-negative” stars like Jaylen Brown, Trae Young, Lamelo Ball, and even Julius Randle have been cast off for very little while elite role players like Anunoby, Bridges, Rudy Gobert, and Desmond Bane have been traded for swaths of young talent and first round picks. The Knicks winning it all has only cemented the trend, but with their conference rivals in Philadelphia forming their own superteam, next season will be a test to whether chemistry can truly outperform talent.</p>      
      <p>The Small Guard Is Back:</p>  
      <p>For a while, it seemed like the undersized guard was losing its place in favor of athletic, versatile wings, with even proven players being cast aside. There may be no better example than Isaiah Thomas - an MVP candidate, a consistent 30 point threat, and the best player on an otherwise pedestrian Celtics squad that clinched the No. 1 seed in an East with LeBron James. After two years of displaying elite offense, one injury was enough for the NBA to decide not only was he not worth a starting role, one of the league’s best scorers now wasn't even worth a rotation spot.</p>
      <p>The purge of small guards did not just stop with Thomas. Concerns over defensive targeting and the ability to create offense with ease have dominated the discussions around small guards despite the impact they provide. Trae Young, Ja Morant, and Darius Garland are all small point guards that have been given up on, even after helping their teams ascend into contention.  It is not just anecdotes either. The average point guard is the tallest it has been in league history at nearly 6 feet 3 inches tall. The trend has been clear - smaller point guards are losing favor to larger guards or versatile wings with guard-like skills.</p>
      <p>But Jalen Brunson has defied the trend. What small-guard doubters overlook is that undersized players, due to their size, are forced to develop craftiness that bigger players never need to. That creativity that can be relied on is something that really only shows up in the playoffs - when the stakes are the highest, defenses are at their best, and every flaw is put under a microscope.</p>
      <p>These playoffs helped prove exactly what small guards still have their place. The Rockets entered the playoffs as a real wild card. Houston had plenty of talent between Durant, Alperen Şengün, and Amen Thompson, but they lacked a true traditional point guard. Thompson, a 6-foot-7-inch, athletic, freak of nature, subbed in as the point guard for the Rockets. But the playoffs showed that everything has its tradeoffs. Thompson showed his ball-handling, playmaking, and shooting skills were not up to par to be a legitimate floor general and it grinded the Rockets half-court offense to a halt, as they lost in the first round.</p>      
      <p>Compare that to Brunson, who can certainly be a defensive target at times, but proved that when the Knicks needed him he could show up. Many times he went on one-man runs to bring the Knicks back from the brink of defeat, and no moment showed it better than the closeout Game 5 of the NBA Finals when Brunson poured in 45 of the Knicks’ 94 points when the rest of the team went missing offensively. Having legitimate floor general skills that you have honed and can fall back on is one of those things that only shows up on the biggest stages and it's something small guards have been forced to develop throughout their careers. Brunson’s heroics are just the most recent reminder.</p>  
      <p>Experience and Mentality Matter:</p>
      <p>We have all heard the tropes of this “Winner’s Mentality,” particularly when older fans are talking about players like Michael Jordan or Kobe Bryant. It is easy to dismiss this as nothing more than just romanticization and embellishment, but a winning mentality is truthfully the most important part of the game.</p>
      <p>These finals taught us that basketball is a game decided by the final score. For as much flack as Victor Wembanyama and Stephon Castle caught for saying that they were in the driver’s seat while being down in the NBA Finals, they were honestly somewhat right. The Spurs arguably outplayed the Knicks in the Finals, as they led for 72% of the series. But the Knicks won in just five games, and ultimately it had everything to do with experience and a winning mentality.</p>
      <p>Brunson and the Knicks remained relentless. They clawed back from double-digit deficits in every game, including a historic 29-point deficit in Game 4, winning by the narrowest of margins through poise on the biggest stage. Every game-sealing free throw, block, tip-in, and play the Knicks capitalized on. Meanwhile, Wembanyama and the Spurs routinely collapsed, blowing leads, throwing away the ball in the late game, forcing unneeded shots, and missing crucial free throws. One team looked poised, experienced, and lethal, while the other looked overconfident, overwhelmed, and unprepared for the moment.</p>      
      <p>The series really opened the conversation about what you look for in a player and especially a star. While grit and poise are praised, rarely do we see it argued as a reason for why a player is a legitimate star. We tend to only argue about skill, production, and accolades, but Brunson has again changed the conversation, as we see that a mentality can overcome greater talent and ascend a player into stardom and a team into the history books.</p>  
      <p>Looking Ahead:</p>
      <p>The Knicks Championship has certainly changed the outlook around the league. The placement of stars over thriving role players is coming into question, the small guard may start to find its place in the league again, and the importance of experience and a winning mentality have only been further legitimized. The NBA is a copy-cat league and with the Larry O’Brien seeming to find a new home every year as of late, the only way for the Knicks to certify their winning formula is straightforward - go out and do it again.</p>
      `  
}, 
  
{

      title: "Eastern Conference Preview: A Way-Too-Early Playoff Picture",
      tag: "Deep Dive",
      excerpt: "Where do the defending champions rank amongst a deep Eastern Conference?",
      date: "August 5, 2026",
      author: "Andrew J. Vincenti",
      image: "images/Playoff_Preview.png",
      content: `
      <p>The Eastern Conference next season may be the strongest it has been since the 1990s. With legitimate threats like the 76ers and Knicks patrolling the top and dark horse teams like the Hawks and Pacers keeping teams on their toes, the Eastern Conference may be shedding its label as the weaker half.</p>
      <p>With the conference looking to be a complete blood bath, here are my way too early predictions for the playoff and play-in seeding at the end of the regular season.</p>
      <p>Playoffs:</p>
      <p>No. 1 Seed: Boston Celtics</p>
      <p>Some may be shocked to see the Celtics this high. While I think the Jaylen Brown trade will ultimately hurt them come playoff time, the Celtics still have an incredibly solid roster around Jayson Tatum. Derrick White and Payton Pritchard will have to take on bigger offensive roles, but Pritchard looks due to take a leap, and Paul George offers solid two-way help himself. Mitchell Robinson provides much-needed rim protection, and the bench with Hugo Gonzalez, Sam Hauser, and Neemias Queta looks incredibly solid.</p>
      <p>The past few seasons, the Celtics have perennially been toward the top of the conference, even without Tatum. Boston is a regular season juggernaut, and with their best player returning, Robinson fortifying the front court, and the alleged analytical anchor in Jaylen Brown now gone, the Celtics look primed to seize their spot atop the conference again.</p>
      <p>No. 2 Seed: Philadelphia 76ers</p>
      <p>The 76ers are a hard team to predict. Their immense talent can just click from the jump and they cruise to a first-seed off of their immense talent. They pose an all-around scoring threat with a dynamic starting five that is rounded off by the playmaking LeBron and Maxey bring. The Sixers have the potential to be a true two-way wrecking ball that is simply too talented to beat.</p>
      <p>But with superteams, that is often not how things go. Brown, Maxey, and Embiid all boast large usage rates, while LeBron has a tendency to run offense his way and VJ Edgecombe is going to look for shots as he develops. Combine this with Brown and his iso-heavy playstyle having a history of being a net-negative for his team, and you wonder if all this talent can actually play-off with each other and produce winning basketball. Not to mention the clear injury concerns that come with Embiid, who is essential to the team’s protection, yet has missed more games than he has played in his career. The Sixers are filled with question marks, and only time can truly answer them, but for now I have them at the No. 2 seed.</p>
      <p>No. 3 Seed: New York Knicks</p>
      <p>My ranking for the Knicks might be questionable at first. I have repeatedly called them my favorites to come out of the East, yet I put them at just third. The truth is the Knicks have never been an impressive regular season team, hovering around 50 wins ever since Brunson arrived in the 2022-23 season, and I don’t expect that to change.</p>
      <p>The only stepback the team took was replacing Mitchell Robinson with Andre Drummond, which raises questions about the team’s defensive consistency. But ultimately, the Knicks have almost the same squad as last year, and they have been the third seed the past two seasons, so the third seed only seems fitting for next season as well.</p>
      <p>No. 4 Seed: Toronto Raptors</p>
      <p>The Raptors are the biggest wild card in the conference to me and everything hinges on whether the Kawhi Leonard trade goes through. Leonard looked elite last season, bringing the Clippers from 6-21 to looking like a legitimate playoff dark horse. Pairing Leonard with Scottie Barnes and RJ Barrett gives the Raptors one of the most intriguing big threes in the conference that can be elite on both ends of the floor.</p>
      <p>But the Raptors still look a ways away from true championship contention. Immanuel Quickley is certainly a good player, but is he really the starting point guard on a championship team? Jakob Poeltl is a solid defensive anchor, but he will have to regularly match up with Embiid, Towns, and the Heat duo of Giannis and Adebayo. Outside of Collin Murray-Boyles, who had a strong rookie season and can see real starting minutes at the center, the bench looks rather bleak. The Raptors big 3 is promising, but the lackluster supporting cast keeps me from viewing them as legitimate contenders.</p>
      <p>No. 5 Seed: Detroit Pistons</p>
      <p>Some may be surprised to see the reigning No. 1 seed this low, but I really don't see the Pistons being any higher. The playoffs proved the Pistons to be frauds, as their half-court offense got exposed for being completely stale. The Pistons added a weapon in John Collins, and while he has been on a downward trajectory, he can add a new dynamic and floor spacing to the offense.</p>
      <p>But the clear offseason story is the Jalen Duren situation, as the Pistons All-NBA center and defensive anchor looks destined to escape the Motor City after contract disputes. While Duren absolutely disappeared in the playoffs, the Pistons are losing their second option and now either have to slide the undersized Collins to the center or start Paul Reed. Being exposed as frauds and then taking this much of a step back really gives me little in Detroit to replicate their regular season success.</p>
      <p>No. 6 Seed: Miami Heat</p>
      <p>The Miami Heat is another team that is truly tough to call. The big-man duo of Giannis and Bam will certainly give any team trouble. Their offense is imposing enough, but the defensive rim protection from the front court pairing can completely shut down offense. Andrew Wiggins and Tim Hardaway Jr. are solid supporting pieces, and Bobby Portis off the bench can help space the floor.</p>
      <p>But the holes in the depth are just too glaring. The team lacks a true third option, Davion Mitchell being the team’s floor general raises serious questions about the offense, and the bench is almost completely depleted after the Giannis trade. If they can find a way to make the offense work they can easily be a top 3 seed, but with current guard rotation I don’t know if I see that happening.</p>
      <p>Play-In:</p>
      <p>No. 7 Seed: Cleveland Cavaliers</p>
      <p>To me, the Cavs were a mid tier team in the East last season and they are only getting worse.  Harden is bound to take a major step back with age, and the already inconsistent defense and wing depth is only going to get worse with the departures of Dean Wade and Keon Ellis. They have a proven solid core, which is why I won’t put them lower, but they clearly aren’t on the same level as the conference juggernauts and aren’t moving in the right direction either.</p>
      <p>No. 8 Seed: Atlanta Hawks</p>
      <p>I think the Hawks might be the most overlooked team in the conference and I can see them placing as high as the No. 4 or 5 seed if things really fall into place. Atlanta pushed the Knicks more than any other team in the postseason and while the loss of Kuminga hurts, the Hawks acquiring Lu Dort only further fortifies the defense and Aaron Wiggins and Devin Carter can help with potential bench depth.</p>
      <p>While there is a clear ceiling to this team, as CJ McCollum, for as good as he was against the Knicks this past postseason, just simply isn’t a real first option on a playoff team looking to go far. But the Hawks will be a nightmare for opposing offenses, and with some McCollum magic, they have the chance to upset any team in the conference.</p>
      <p>No. 9 Seed: Orlando Magic</p>
      <p>The Magic look like the embodiment of a team stuck in NBA purgatory. Paolo Banchero and Franz Wagner are a solid duo but neither are quite at that superstar level. Desmond Bane has been a decent third option, but he hasn’t quite elevated the offense as expected, and the Magic gave up a haul of picks to acquire him, handicapping their ability to make future trades. The rest of the starting five and bench merely follows the trend. Not that good, not that bad, just kind of in the middle.</p>
      <p>I really don’t see the Magic placing any higher than the No. 6 seed, but I also would be shocked to see them not at least in the play-in. Their historic Game 6 collapse against the Pistons last year in which they only scored 19 second-half points completely exposed the Magic’s incredibly stagnant offense, which I am sure a first time NBA head coach is unlikely to fix.</p>
      <p>No. 10 Seed: Indiana Pacers</p>
      <p>The No. 10 seed for me was a tight battle between the Pacers and the Wizards. I think the Pacers ultimately get the edge because they are a far more proven team. This core has made it to the finals and are playoff-tested.</p>
      <p>Why I won’t put the Pacers any higher is that they looked like the worst team in the NBA last season and one guy coming off an achilles tear isn’t going to suddenly ascend them to playoff contention. The Pacers’ Finals run may have just been catching magic in a bottle and not having Myles Turner to anchor the defense is a major hit.</p>
      <p>Looking Ahead:</p>
      <p>Ultimately the East is as stacked and competitive as it has been in years. The teams at the top all have their own questions to answer this season, while the teams after all flash some promise. The conference is incredibly deep, with even solid teams like the Wizards and Hornets looking like they may be on the outside looking in, even with talented pieces.</p>
      <p>Only time will tell whether my predictions hold true, but for the first time in a long time the Eastern Conference is looking like can’t-miss basketball.</p>      
      `  
},   

{

      title: "Not So Superteam - Is the Philadelphia 76ers powerhouse bound to fail?",
      tag: "Analysis",
      excerpt: "The Knicks just proved how far roster construction and chemistry can take a team, but can the Sixers' uber-talented squad buck the trend?",
      date: "July 29, 2026",
      author: "Andrew J. Vincenti",
      image: "images/LeBron_James_and_Joel_Embiid,_Olympic_Games_2024.jpg",
      content: `
      <p>LeBron’s move to the Philadelphia 76ers is historic. Beyond just one of the greatest players in the league’s history changing teams, we may be witnessing the formation of the most talented starting five in NBA history.</p>
      <p>The Greatest Starting Five We Have Seen:</p>
      <p>While the superteam Warriors of the 2010s had arguably two of the top-3 players in the league in Stephen Curry and Kevin Durant, the Sixers have four guys that can easily average 25+ points per game while also having a microwave scorer in VJ Edgecombe rounding out the starting five. Never before have we seen a lineup with this much all around scoring talent, which can form perhaps the most potent offense of all time, seemingly incapable of having an off-night.</p>
      <p>The Sixers pair this dangerous offense with a fairly well-rounded defense. Maxey is the only weak point on that end of the floor, while the rest of the starters are all more than capable two-way players. LeBron and Embiid have All-Defensive Team honors to their names and Jaylen Brown is the self-proclaimed “best two-way player in the world.”</p>
      <p>If this Sixers squad pans out, with their talent on both ends, there is not much any other team in the league can do to stop them.</p>
      <p>Not So Superteams:</p>
      <p>But looking at past superteams of this era, they rarely match their initial hype. Whether it was the Suns’ trio of 30 point scoring threats in Kevin Durant, Devin Booker, and Bradley Beal, or even LeBron’s earlier superteam of himself, Anthony Davis, and Russell Westbrook, superteams often fall well-short of expectations as simply stacking talent doesn’t guarantee success.</p>
      <p>Poor chemistry, selfish interests, and injury risks often sabotage these talent-stacked teams and the Sixers look no different. The on-court fit certainly may be better than most superteams, as LeBron and Maxey are legitimate floor generals that can smooth out the offense, but I am still far from sold on the Sixers.</p>
      <p>While the collection of scoring talent in the Sixers starting five is certainly potent, actually tapping into that potential is what is going to win games. Ultimately there is only one ball, meaning playing well off of it is essential for the offense. Just look at the Warriors super-team, where Steph, Klay, and Draymond all thrived off the ball in a motion-heavy offense, which made the addition of Kevin Durant able to work.</p>
      <p>Are the Sixers Bound to Fail:</p>
      <p>When looking at the Sixers you don’t see the same seamless fit. LeBron has historically run offenses in his own way, while Brown and Maxey are towards the top of the league in isolation frequency. Meanwhile Embiid is a former MVP who works best with consistent post touches and Edgecombe is a budding star that expects shots.</p>
      <p>The on-court fit is truly only made worse by off-court personal interests. LeBron made the move to the Sixers with a championship in mind, and it is hard to imagine the self-declared GOAT settling for a supporting role when the lights are the brightest. Meanwhile, Brown is on a mission to prove he belongs in the top-tier of stars alongside Jayson Tatum, and by the on-off numbers, his game has historically detracted from his team. Now these egos are placed on top of an already established system with Maxey and Embiid in Philly alongside an ascending Edgecombe and the situation looks bound for disaster.</p>
      <p>But even if the team can figure out how to balance competing interests, injuries remain a large concern, especially on the defensive end of the floor. Embiid’s injury history is no secret. He has missed more games in his career than he has played and has clearly started to slow down. If Embiid is out in the playoffs, the Sixers have no real option for guarding opposing bigs like Towns, Giannis, or Wembanyama. Even if Embiid is on the floor, it is far from guaranteed that he will be mobile enough to have a real defensive impact. LeBron hardly helps the matter as his age makes his availability a real concern, and even if he is playing, his defensive effort has been incredibly inconsistent over the past few seasons.</p>
      <p>The Final Verdict:</p>
      <p>Ultimately this Sixers team has too many question marks for me to feel confident in them, especially with how dominant of a run the Knicks just had. The offense has too many mouths to feed, the defense relies on the fragile health of its frontcourt, and the depth, especially at the center position, is cause for concern. Compare that to the battle-tested Knicks, who have a clear pecking-order, coherent chemistry, and have proven they can reach the mountain top.</p>
      <p>The East is bound to be a blood bath next season, but even with Philly stacking the deck, I still have the Knicks making it back to the NBA Finals.</p>
      `  
}, 




  
{

      title: "The Brunson Dilemma: Where does the NBA’s Finals MVP rank amongst NBA stars?",
      tag: "Analysis",
      excerpt: "Brunson just ended the Knicks half-century-long Championship drought, but has never made an All-NBA first team. Where does the champion truly rank?",
      date: "July 22, 2026",
      author: "Andrew J. Vincenti",
      image: "images/Brunson_rank.png",
      content: `
      <p>With over a month having passed since the Knicks Championship and a new season on the horizon, the question looms - where does Brunson rank amongst the league's best players?</p>
      <p>The Brunson Dilemma:</p>      
      <p>The question is incredibly polarizing. Brunson just led the Knicks to their first title in 50 years while leading the league in scoring in the playoffs and averaging 33 points, 5 assists, and 4 rebounds against the unanimous defensive player of the year. It feels like Brunson should be the best player in the NBA or at the least a consensus top-3.</p>
      <p>But even after his championship run, many fans still consider Brunson to be closer to a fringe top-10 player than a bonafide top-5 superstar. When you look past Brunson’s electric post-season this year, his award case is fairly barren. Three All-Star appearances and three All-NBA second teams is nothing to scoff at, but it doesn’t scream Top-5 player either. Quite honestly, purely off talent, he isn’t quite on par with the top stars of the league.</p>  
      <p>How Brunson Compares on Both Ends:</p>
      <p>Brunson is a legitimate offensive engine. Top 10 in points, offensive win shares, and offensive box plus minus simply speaks for itself. Although any of these statistics, regular or advanced, proves that while he is an offensive force, he is not a transcendent offensive option like Jokic, Doncic, and Shai. Brunson is as good a scorer as almost anybody in the league, as he more than proved this postseason, and combines that with strong playmaking, putting him in the top 5 conversations.</p>      
      <p>But basketball is played on both ends of the floor, and that’s where Brunson starts to lag behind. Brunson is undersized, making him prone to being targeted on defense, as Defensive Estimated Plus-Minus ranks the Knicks’ guard as a first percentile defender. But the defensive-liability narrative is somewhat overstated, as Brunson ranks in the 99th percentile of isolation defense, 77th percentile in pick-and-roll defense, and leads the NBA in charges drawn. Brunson isn’t a liability, but he is limited by his size and has been a net-negative on defense ever since he came into the league. While defense is not the end-all-be-all for guards, it certainly plays a factor when splitting hairs to decide the best player in the league.</p>
      <p>Brunson’s offense is great, but not historically great, which is only hurt by his underwhelming defense. Two-way threats like Wembanyama, Antetokounmpo, Tatum, Shai, Edwards, and Cunningham can put out similar offensive production, while also disrupting opposing offenses. Meanwhile, offensive juggernauts like Doncic and Jokic simply outperform Brunson on the offensive end with their mix of elite scoring and playmaking, while providing similar if not better defense.</p> 
      <p>Talent vs. Clutch - Where Does Brunson Rank:</p>
      <p>Purely looking at skillset, Brunson is closer to falling out of the top-10 than he is to leading the league. But talent is only half the equation. Making sure that talent shows up on the biggest stage ultimately matters just as much, and it's where Brunson truly ascends.</p>      
      <p>Jumping from tenth to first in points per game in the postseason is a testament to how Brunson performs when the lights are the brightest. Whether it was sparking the Eastern Conference Finals Game 1 comeback, dropping 36 points in the historic 29-point Game 4 comeback, or capping off his iconic Championship run by scoring 45 when the rest of the offense disappeared, Brunson was there when the Knicks needed him. Brunson proved he is a guy that puts the team on his back and he does it better than anybody else in the league.</p>
      <p>By contrast, all of Brunson’s peers shrank when the lights shined the brightest. Wembanyama underwhelmed in the finals, Jokic played the worst series of his career against an injury-riddled Timberwolves team, Edwards played poorly for most of the Spurs series, and Shai couldn’t manage 20 points in crucial games against the Spurs. While other stars struggle in the spotlight, that's when Brunson plays his best ball - that’s why he’s Captain Clutch. The question must be asked, how valuable is talent if it doesn’t show up when you need it the most?</p> 
      <p>Ultimately, the answer is not straightforward. There’s an argument to be made that if you could take any player to be your leader in a playoff series, Brunson would be the first pick. For me personally, I think Brunson ranks just outside the Top 5. Shai, Jokic, Giannis, Doncic, and Wembanyama are generational and truly transcendent talents and Brunson just isn’t quite there. Maybe he can outplay them in a playoff series, but if I am building a franchise I am taking any of these five ahead of Brunson. But after them, I don’t think anybody has a body of work that can compare with Brunson. While Brunson may not be a generational talent, redefining the game, he is a legitimate 1A option, a perfect leader for his team, and an NBA Champion.</p>
      `  
}, 



  
{

      title: "Have the Philadelphia 76ers Overtaken the Knicks as The King of the East?",
      tag: "Analysis",
      excerpt: "With the acquisition of Jaylen Brown, the Sixers may have the most talent on paper. But is it enough to beat the Orange and Blue?",
      date: "July 10, 2026",
      author: "Andrew J. Vincenti",
      image: "images/tyrese-maxey-76ers-archivo-2026-09973edc.jpg",
      content: `
      <p>The Philadelphia 76ers have elevated into true contention status with the recent trade for Jaylen Brown. Gaining an MVP candidate in Brown could be a massive piece for a team looking to get over the hump, but is Philly’s newest addition doing more harm than good?</p>
      <p>On the surface, it looks like Philly got away with highway robbery. They are picking up a legitimate offensive weapon in Brown for the mere price of a 36-year old Paul George, two firsts, and two seconds. The former Celtic is coming off a season where he led an undermanned Boston squad to the second seed in the absence of Jayson Tatum. With career highs of 28.7 points, 5.1 assists, and 6.9 rebounds a game, Brown placed sixth in MVP voting.</p>
      <p>Brown is joining a star-studded Sixers squad, with Tyrese Maxey as the lead guard, Joel Embiid fortifying the front court, and a budding star in V.J. Edgecombe providing an extra punch. The team also picked up Dean Wade, who can add crucial floor spacing as a forward. With the acquisition of Brown, the Sixers are looking like the most talented team on paper in the Eastern Conference, but if last season has taught us anything, that doesn’t always guarantee winning.</p>
      <p>Even with the addition of Brown, I still see the Knicks as the team to beat in the East. Beyond being the reigning NBA Champions, their roster construction, chemistry, and reliability give them a leg up over their Atlantic Division rivals.</p>
      <p>Are the Sixers Taking On a Paradox:</p>
      <p>While Brown is an incredible talent, the Sixers may face the struggle of  “The Jaylen Brown Paradox”. Brown’s impressive counting stats, especially for a second-seeded Boston team that had no expectations this year, make him look like a true superstar and MVP candidate. But the on-off numbers, especially when contrasted with his former co-star’s, tell a different story.</p>
      <p>By the on-off numbers, Brown is actually a negative player, posting a career -1.3 on-off metric. It isn’t just his early years dragging him down either, in the Celtics’ championship 2023-24 year, Brown posted a net rating of -5.7, and in his recent, MVP-level year, he posted a -4.4. In the seven games against Philadelphia this season, Brown was a blatant net-negative compared to Tatum. The team with just Tatum on the floor had a net rating of +15.6, with both their stars it dropped to a +4.5, and with just Brown it plummeted to -18.6. Even if you’re not a fan of analytics, the Celtics going 9-2 without Brown last season, a better winning percentage than they had with him, encapsulates the former Celtic’s impact on winning.</p>
      <p>But the question arises, how can such a talented player have such a negative impact? The answer all lies in playstyle. Brown isolated the seventh most out of any player last season, while scoring just 1.01 point per possession on isolation plays, which is less than the 1.15 average for an NBA offense. The issue for Brown is that, unlike Tatum, he simply doesn’t put enough pressure on defenses. His handle and ability to get to the rim in the half-court are inconsistent, meaning he doesn’t draw doubles, and doesn’t often set up his teammates for plays. While he is talented enough to score one-on-one, it grinds the offense to a halt and simply isn’t that efficient, which can help explain his poor on-off numbers.</p>
      <p>For a team like the Sixers, Brown’s flaws will only be exacerbated. Maxey is used to being the lead guard and isolates a lot himself, Edgecombe shot nearly 15 times a game as a rookie, and Embiid is a former MVP, all of whom are going to have to now work around Brown. Of the Sixers’ starters, Maxey is the only one who can be a true playmaker, which could make the offense a shot-chucking disaster.</p>
      <p>Why the Knicks Have the Edge:</p>
      <p>To make matters worse for the Sixers, the team is reliant on Embiid’s health, which has proven anything but reliable. In his career, Embiid has missed more games than he’s played, and he has failed to appear in more than 40 games in any of the past 3 seasons. Embiid is needed to anchor the frontcourt, as the team doesn’t have another true center option, which is especially important in a series against the Knicks where the team needs somebody to guard Karl-Anthony Towns.</p>
      <p>Philly has a lot of questions to answer with their new team, while the Knicks already have things figured out. The Knicks have the championship formula with all of their core pieces besides Mitchell Robinson returning. The pecking order is clear, their players know how to play off each other, and most importantly, they can play winning basketball no matter the stage. Brunson is undoubtedly a 1A option, while the Sixers arguably don’t have one at all. OG Anunoby and Mikal Bridges play seamlessly off of Brunson’s gravity, while the fit for the Sixers looks anything but natural.</p>
      <p>The Knicks’ mix of talent and chemistry has proven it can make up for any talent advantage on paper, while the Sixers may be held back by the league’s biggest paradox, which is why the East still runs through the Orange and Blue.</p>
         
      `  
}, 

  
  
  
  {

      title: "James Dolan kicks off the Knicks 2026 offseason with a masterclass in modern sports greed",
      tag: "Analysis",
      excerpt: "The Knicks 2026 Draft wasn’t just a disaster - it was the pinnacle of greed and mismanagement.",
      date: "June 27, 2026",
      author: "Andrew J. Vincenti",
      image: "images/Dolan_Offeseason.png",
      content: `
      <p>The biggest threat to the Knicks next season isn’t the Thunder or the Spurs, but instead the team’s own owner - James Dolan.</p>
      <p>Perhaps the only downside of the Knicks winning the NBA Championship is that Dolan can now claim to have brought the Big Apple its first championship in 53 years. The greedy, cheap billionaire-owner who missed the 2017 Draft because his band had a performance, a draft where we took Frank Ntilikina over Donovan Mitchell, now lays claim to an NBA championship.</p>
      <p>The Mismanagement of the 2026 Draft:</p>
      <p>But the Knicks Larry O’Brien run happened in spite of their owner and the 2026 Draft only proves it. The Knicks' picks themselves weren’t the biggest issue. The team drafting a project guard in Jack Kayil when the team urgently needs big man depth was a puzzling move, but snagging Tyler Nickel with the 47th pick could be a legitimate steal.</p> 
      <p>The real issue is that, instead of looking to build off their championship core, the Knicks decided to trade their assets for cash because James Dolan is too cheap to go into the second apron. The Knicks could have used their late first to add much-needed wing or center depth in the form of Joshua Jefferson or Isaiah Evans, or they could have even been proactive and traded up to get someone like Allen Graves or Zuby Ejiofor. Instead we traded back in the draft to deepen our cash reserves despite our owner being a literal billionaire.</p>
      <p>The Heart of the Issue:</p>
      <p>The most pressing problem is that Dolan could cost the team beyond just missing out on young talent. The main reason the Knicks needed to draft wing and center depth in the first place is because the team could stand to lose core pieces like Mitchell Robinson and Landry Shamet if their owner refuses to open up his checkbook.</p>
      <p>Some are coming to defend Dolan’s decision of avoiding the second apron because it comes with restrictions on the team’s ability to trade and sign players. But the truth is that the Knick’s owner is driven not by some grand, forward-thinking vision but by the desire to amass a collection of presidents to line his pockets. Knicks management has urged Dolan to enter the second apron because they understand the team’s priority should be re-signing their proven, championship squad above all else.</p>  
      <p>Dolan and Modern Sports Greed:</p>
      <p>Ultimately, Dolan’s stingyness is a masterclass in modern sports greed. It is an utter embarrassment that one of the league's premier franchises is putting historic profits ahead of a back-to-back title run. Truthfully, why own a franchise if you refuse to spend money on it. Owners like Dolan are the reason why I won’t criticize teams like the Los Angeles Dodgers, who at the very least are willing to spend the money to deliver a good team to their fans. Dolan, on the other hand, is just a testament to the world of sports today - a world where winning and fan experience are put on the backburner in favor of earning historic profits.</p>  
      `  
},  




  
{

      title: "Start Spreading the News: The New York Knicks Shatter Half-Century Long Championship Drought",
      tag: "News",
      excerpt: "Jalen Brunson clinched the Knicks’ first Larry O’Brien since 1973 with a historic 45 points to close out the series.",
      date: "June 17, 2026",
      author: "Andrew J. Vincenti",
      image: "images/Spreading_News.png",
      content: `
      <p>“Go ahead and cry! After 53 years, the Knicks are finally NBA champions once again!” Not long ago, if somebody had told you that these words from historic announcer Mike Breen would be the final call of the season you would have thought they were just dreaming.</p>
      <p>A Historic Turnaround:</p>
      <p>Flashback to April 24 and the Knicks looked dead in the water. After a heartbreaking loss to the Pacers the season before, the 2026 season looked destined to flameout in disappointing fashion yet again. The Orange and Blue had just lost back-to-back one-point games to the No.6 seeded Atlanta Hawks and were staring down a 2-1 hole and their odds of winning the Championship had fallen to just 1.9% on polymarket.</p>
      <p>But after that day, which featured a fiery rant from Stephen A. Smith, the Knicks seemingly transformed into an entirely different team. What followed is possibly the greatest playoff run in the league’s entire history. The Knicks closed out the postseason on a 15-1 run, sweeping the 76ers and Cavaliers in back-to-back series, posting the largest point differential in postseason history, and capping off their dominant campaign by upsetting the heavily favored Spurs in just 5 games.</p>
      <p>Captain Clutch Delivers:</p>
      <p>Game 5 of the NBA Finals encapsulated not just the feeling of the series, but of the entire postseason. The Knicks trailed by as much as 16 points and Brunson, as he has done for the entire series, put the team on his back. Acting as nearly the sole source of offensive production, Captain Clutch scored 45 of the team’s 94 points, including going on a 10-0 run by himself in the fourth quarter to tie up the game.</p> 
      <p>Every point of Brunson’s scoring barrage was needed to pull off yet another razor thin comeback, as Og Anunoby and Karl-Anthony Towns shot a combined 4-of-18 from the field, while Bridges served as the only form of offensive help with an efficient 14 point performance. But the defensive end is where the team truly stepped up, stifling the Spurs’ duo of Wembanyama and Fox. Wemby was forced into his worst offensive performance of the finals with just 19 points on 7-of-19 shooting, while Fox posted yet another stormtrooper-esque shooting performance.</p>
      <p>Everything from Brunson’s stellar performance to the 16-point comeback captured the magical feeling of this postseason run. With their backs against the wall just a month and a half ago, the Knicks needed to change if they were going to truly compete for a championship, and when that same adversity came up again in the Finals, the Orange and Blue were ready.</p>
      <p>Receipts Collected:</p>
      <p>With NBA Champions now preceding their names, the Knicks have proven the doubters wrong. Towns has proven he’s not “too soft” to be a champion, Anunoby proved he is the best 3&D player in the league, Bridges silenced the critics that said the Knicks traded too many picks for him, while guys like Hart, Shamet, and Alvarado who had practically been given up on, showed their ability to be crucial glue guys. Even Mike Brown proved he can elevate a team to a championship level after being fired by the Sacramento Kings.</p>
      <p>But nobody has proven more than the captain at the helm - Jalen Brunson. After all the noise about Brunson being “too small” and not a “1A” type of player, Brunson silenced the noise with a dominant playoff run, capped off with a Finals MVP. Brunson showed that he can outplay any player on the biggest stage en route to securing a championship, a feat that even some of the game’s greatest guards like Steve Nash, Chris Paul, Allen Iverson, and James Harden could never quite reach. Brunson’s playoff run is up there with some of the greatest ever, raising the question of not just where he ranks among all-time Knicks, but where he ranks amongst the greatest to ever step foot on the hardwood.</p>
      <p>While Brunson and the Knicks continue to write their story and leave their impact on the long legacy of the NBA, for now, the 2025-26 Championship etches their name in the history books as a new era of New York basketball is among us.</p> 
      `  
},  

  
  {

      title: "Miracle at MSG: OG’s Tip-in seals 29-point Comeback as the Knicks are One Win Away from NBA Immortality",
      tag: "News",
      excerpt: "Brunson’s 36 and OG’s 33 points helped the Knicks overcome a dismal first half to secure the 107-106 to go up 3-1.",
      date: "June 11, 2026",
      author: "Andrew J. Vincenti",
      image: "images/OG_Tip.png",
      content: `
      <p>Down 29 against perhaps the best player in basketball any other team would have folded. But the 2026 Knicks team is truly something special.</p>
      <p>The Spurs opened the game by setting the NBA Finals record for the most threes made in a half and the record for the most points scored by an away team in the first half in Finals history. By all means the game was lost for the Orange and Blue. Sports social media network Overtime had already posted their instagram graphic declaring the series was tied 2-2. But for Jalen Brunson and OG Anunoby this was all just noise.</p>
      <p>The Inevitable:</p>
      <p>There have been a lot of incredible stats from the Knicks postseason run so far. The best net rating and point differential in postseason history, the greatest 10-game stretch in NBA history, and 46 days without losing a basketball game are other worldly stats.</p>
      <p>But perhaps no stat encapsulates this team better than the fact that, now after Game 4, the team has a winning record when down 14 points in the second half. What should be a nearly insurmountable lead may as well be a fresh slate if your team is playing the Orange and Blue. There is no way to say it other than that the Knicks are clutch.</p>
      <p>That is truly what has made the difference in this NBA Finals so far. We have seen stretches where the Spurs look like they are just the clearly superior basketball team just like all the oddsmakers predicted. The Spurs became the first team to lead by double digits by the end of every first quarter in NBA Finals history. You would expect the series to be over by now, and for Wembanyama to be hoisting his first Larry O’Brien, but instead the Knicks are in the drivers seat up 3-1. No matter how big the deficit or how thin the final margins, the Knicks have felt inevitable.</p>
      <p>Garden Madness:</p>
      <p>The Knicks went on an 11-0 run to steal Game 1 on the road, came up with a crucial steal and stop to clinch Game 2, and now Game 4 is just the latest of the Orange and Blue’s feats. A 29 point comeback, outscoring the Spurs 32-16 in the final frame, with Anunoby coming up with a crucial block and tip in to secure the commanding 3-1 lead.</p>
      <p>The stars for both sides certainly came to play. For the Spurs, Wembanyama dropped 24 points and 13 rebounds, albeit on an inefficient 9-of-25 from the field, which has been a trend for him this series, while Dylan Harper continued his impressive Finals run with an efficient 21 point display. But the Knicks’ duo of Brunson and Anunoby were not to be outmatched, as Brunson dominated with 36 points and 7 assists, while also pitching in with 5 rebounds and 3 steals. But Anunoby stole the show with his late game heroics to cap off a herculean 33 point performance, where he shot a blistering 7-of-9 from three and 10-of-15 from the field.</p>
      <p>A Win Away:</p>
      <p>You can analyze the games all you want. You can talk about the Knicks offensive scheming to create open threes and work around Wembanyama or their work on defense to force the 7 '5 alien out of the paint, but at the end of the day the Knicks winning comes down to the fact that they just have the “it factor.” No matter how slow Brunson starts a game, you know the barrage will come. You know the three pointers will start to fall, the defense will become lockdown, and the knock out run is looming.</p>
      <p>I called it in my series preview and I will say it again, the Knicks will be hoisting Larry O’Brien at the end of the 2026 season. Only this time when I am saying it, they are just one game away.</p>
      `  
},   

{

      title: "Flipping the Script: Brunson Comes Alive in the Clutch as Knicks’ Closing 11-0 Run Steals Game 1",
      tag: "News",
      excerpt: "Down 14 in San Antonio, Brunson shrugged off injuries to take over late in the fourth to stun the Spurs.",
      date: "June 5, 2026",
      author: "Andrew J. Vincenti",
      image: "images/Brunson_Final_GM1.png",
      content: `
      <p>The oddsmakers called the Spurs heavy favorites. They said that the Knicks couldn’t handle Wemby. But a miraculous 11-0 closing run from the Orange and Blue just completely flipped the script on the NBA Finals.</p>
      <p>Game 1 of the NBA Finals proves that if there's any player you want on your team for a playoff series, it's Jalen Brunson. In a gritty duel where the Knicks shot just 41% from the field and the Spurs shot a dismal 36%, Captain Clutch battled through injuries and put the team on his back, dropping 30 points with 13 coming in the 4th quarter alone.</p> 
      <p>In a game that was up and down the whole way, Brunson struggled out of the gates, shooting just 5-of-15 from the field. Knicks fans were holding their breath in the first quarter after Brunson headed to the locker room with a knee injury in the first quarter before going down again in the second quarter with an injured ankle, but he was able to remain in the game.</p> 
      <p>Like he has done all postseason, the Knicks’ captain came through again in the clutch. When the Spurs looked ready to take control in the fourth after a 9-0 run gave them the lead, Brunson sank a clutch three and drilled a dagger mid range shot to fuel an 11-0 Knicks run that iced the game.</p> 
      <p>On the other end, Wembanyama struggled in his Finals debut. His 26 points seems impressive, but he shot just 6-of-21 from the field with six turnovers. The biggest issue is that Wemby couldn’t consistently get to the paint as the Knicks defense forced the 7’5 freak of nature to attempt nine three pointers on the night and he made just two of them. Wembanyama capped off his struggles with a costly turnover in the final minute that sealed the Game 1 loss for the Spurs.</p> 
      <p>The Spurs supporting cast didn’t help pick up their star’s slack. Fox, Castle, and Vassell combined to shoot 2/15 from downtown. While Champagnie caught fire in the second quarter, after all of his trash talking, he completely disappeared in the second half. The only help Wemby got was from Dylan Harper, who looked like the best player on the floor for the first half of the game and ended the game with 16 points on 6-of-10 shooting.</p> 
      <p>The Knicks, by contrast, had solid help all around. KAT dropped 18, 12, and 4 and, interestingly, found success attacking Wemby off the dribble. OG hit timely shots late, Landry Shamet played well offensively in extended minutes, and Josh Hart remained the glue guy with 15 rebounds, 6 assists, and 4 steals.</p>
      <p>The Knicks defense was nothing short of incredible. As I said in my series preview, if the Knicks force Wemby off his spots and make him settle on the perimeter, the offense can go very dry, and that's exactly what happened in Game 1. But for all the good, the Orange and Blue’s offense looked bothered the whole game, struggling to put pressure on the rim with the unanimous Defensive Player of the Year locking down the paint.</p> 
      <p>Looking ahead, the Knicks are going to have to figure out how to work around Wemby because Brunson can only throw the offense a life raft so many times. Hart’s inability to shoot certainly makes things awkward, but the Knicks have shown the ability to adjust and overcome the entire postseason, which is why I think the Knicks could very well be hoisting Larry O’Brien at the end of this season.</p> 
      `  
}, 

 {  
      title: "Captain Clutch vs. The Alien: Does the Knicks Dominant Run End Here?",
      tag: "Analysis",
      excerpt: "In a rematch of the 1999 NBA Finals, the cruising Knicks face their toughest challenge yet.",
      date: "June 3, 2026",
      author: "Andrew J. Vincenti",
      image: "images/Wemby_Finals.png",
      content: `
      <p>After a long season, the NBA Finals have arrived, and despite all the doubt, the Knicks are making an appearance for the first time since 1999. Unfortunately for the Knicks, awaiting them on the other side is a 7’5 behemoth that has taken the league by storm.</p>
      <p>Polymarket currently gives the San Antonio Spurs a 63% chance to win the NBA Finals and DraftKings has them as -220 to win it all. However, I am not fully sold on what the oddsmakers are foretelling, as I am here to say that at the end of this series, the Knicks will be crowned NBA Champions.</p> 
      <p>While I stand firm in my faith in the Orange and Blue, it is no secret why the Spurs are favorites. They have the best player in the series, and perhaps in the league, in Victor Wembanyama and overall their roster is more talented. Wembanyama is a force to be reckoned with on both ends, paired with a veteran guard in De’Aaron Fox to keep the offense running smoothly, a young duo of talented guards with Stephon Castle and Dylan Harper, and plenty of shooting and defense from Julian Champagnie and Devin Vassell.</p> 
      <p>The Spurs boast a well-constructed roster with incredible talent on both ends and they have proven themselves to be legitimate after a hard-fought seven game series against the Thunder. Truth be told, if both teams play their best ball, the Spurs will be crowned NBA champions.</p> 
      <p>But playing your best on the biggest stage is a big assumption and that's where the Knicks have the upper hand. The Knicks just played the best 11 game stretch in NBA history against some of the best teams in the East. The Orange and Blue have looked utterly dominant in just about every aspect - they have posted the highest net rating by a team in a playoff run in NBA history, leading the postseason in both offensive and defensive rating, have shot the highest three point and effective field goal percentage of any team so far this postseason, and are tied for the best assist to turnover ratio so far this postseason.</p> 
      <p>Simply put, the Knicks excel at maximizing their talent. They have played their best basketball every game since going down 2-1 to the Hawks with the exception of their poor first three quarters in Game 1 of the Eastern Conference Finals. They have managed to maximize the talent on their roster from stars like Brunson and KAT all the way down to guys on the bench like Landry Shamet, who was pivotal last series with his ability to torch the nets from downtown.</p> 
      <p>On the other hand, the Spurs, while they hold incredible talent, do not have the same level of consistency. At their best, the Spurs are world beaters, but when they are off it can look ugly. The Spurs dropped a game against the Blazers, were taken to six games by a hobbled Minnesota team, and were blown out several times in the Thunder series. The Spurs’ young guards are prone to rookie mistakes, like Castle having 20 turnovers in just the first two games of the Western Conference Finals. The Thunder have shown that physical defense can get Wemby out of the paint, and the Knicks will live with Wembanyama trying to create from outside, as he shot 4/15 from the field in a pivotal Game 5.</p>
      <p>The Knicks are perfectly built to exploit the Spurs weaknesses. Their strong defensive wings can get physical with Wemby and also bother the Spurs’ tandem of elite guards. On the other end, the Knicks elite floor spacing makes it much harder for Wemby to play like a free safety and roam the paint, which is when the Spurs defense is at its best. Wembanyama will likely guard Josh Hart so he can roam, meaning Hart’s ability to knock down his open threes will be crucial in determining how effective the unanimous Defensive Player of the Year will be.</p> 
      <p>The Knicks are certainly underdogs in this Finals matchup, but I think too many people are looking at potential rather than what we have actually seen. The Knicks have consistently shown that their elite scheming, consistency on both ends, and veteran experience can carry them through a dominant playoff run, which is why I am predicting the Knicks to win in 6 games.</p> 
      
      `  

},  

{
      title: "Welcome to New York: Knicks sweep the Cavaliers to clinch their first NBA Finals berth since 1999",
      tag: "News",
      excerpt: "After a historic collapse in game 1, the Cavs ultimately couldn’t survive the concrete jungle.",
      date: "May 28, 2026",
      author: "Andrew J. Vincenti",
      image: "images/Knicks_Cavs.png",
      content: `
      <p>The New York Knicks are heading to the NBA Finals for the first time since 1999. While the news is exciting enough on its own, the most promising part is how the Knicks have arrived here.</p>
      <p>The Orange and Blue haven’t just been winning games - they have been absolutely dominating their opponents. 11 straight wins, back-to-back sweeps, the best net rating in NBA postseason history by a comfortable margin, and the largest playoff point differential in NBA history doesn’t even tell the full story. The Knicks have proven to be killers these playoffs, whether it has been coming back in historic fashion in Game 1 of the Eastern Conference Finals or winning by an average margin of 40 points in elimination games.</p> 
      <p>The Cavs were not spared from the Orange and Blue barrage. After their historic collapse in Game 1, the Cavaliers simply looked defeated. No game for the rest of the series was particularly close, with the Knicks winning comfortably by double digits every game, including a 37-point demolition in game 4 where the Cavs looked like they had already quit. But at least The Land can take solace in the fact that, analytically, they won two out of the first three games.</p>
      <p>With Game 1 of the NBA Finals a mere week away, it is important to look at not just the fact that the Knicks are winning, but how they are winning. The Knicks’ lethality comes from a far more diversified offense compared to last season, combined with a suffocating defense.</p> 
      <p>A Revamped Offense:</p>
      <p>While last postseason, the Knicks offense often looked stagnant and reliant on tough shots and “Brunson ball” to bail them out, this season the offense looks entirely revamped. The Knicks lead the league in assists this postseason, which comes in no small part due to Karl Anthony Towns emerging as a legitimate playmaking threat. The big man has averaged 6 assists these playoffs, a major step up from the 1.3 that he averaged last season. With the ball moving around, OG Anunoby, Mikal Bridges, Landry Shamet, and even Josh Hart have all been able to find their roles in the offense and step up when needed, which was crucial in the Eastern Conference Finals.</p>
      <p>Defense Fueling The Break:</p>
      <p>The Knicks defense has helped fuel their offense. The team employs an aggressive style of defense that prioritizes switching and allows their wing duo of Bridges and All-Defensive 2nd Teamer OG to roam like free safeties to disrupt opposing offenses. Behind their elite defensive wing duo, the Knicks have wreaked havoc, posting a +16 turnover differential in the Eastern Conference Finals, including a Game 4 where the Cavs recorded 22 turnovers that the Knicks turned into 34 points on the other end.</p>
      <p>The Ultimate Test Awaits:</p>
      <p>With their diverse offense and hounding defense delivering the most dominant 10-game stretch in the league’s history against some of the best opponents in the East, the Knicks enter the NBA Finals scorching hot. Knicks fans once again have hope, hope for a team that has run through the Eastern Conference in historic fashion and is led by “Captain Clutch,” who always seems to meet the moment when the lights shine the brightest.</p>
      <p>While the Knicks are yet to face their toughest challenge yet, awaiting the winners of the Thunder-Spurs series, the Orange and Blue have clinched their first NBA Finals this century, as fans await to see if the Concrete Jungle is truly where dreams are made of.</p>
    
      `  
},
  
  {
      title: "Eastern Conference Finals Preview: Are the Knicks destined for the NBA Finals?",
      tag: "Analysis",
      excerpt: "Can the red-hot Knicks avenge the disappointment of last season?",
      date: "May 18, 2026",
      author: "Andrew J. Vincenti",
      image: "images/ECF_Preview.png",
      content: `
        <p>Following Cleveland’s 125-94 dismantling of the Detroit Pistons last night, the stage is set for a rematch of the 2023 first round series between Knicks and the Cavaliers, only this time they are fighting for a spot in the NBA Finals.</p>
        <p>Prediction markets currently give the Knicks upward of a 70% chance to win the series and honestly it's not hard to see why.</p>
        <p>The Knicks were preseason favorites to come out of the East, and while their regular season campaign was disappointing, the team has found its stride in the postseason, winning its last seven games in dominant fashion. The Orange and Blue have been the hottest team in the East all postseason, behind elite production and marksmanship from Jalen Brunson, the emergence of Karl Anthony Towns as a viable playmaking threat, and a strong team defense that has allowed the fewest points per game of any team these playoffs.</p>
        <p>While the Knicks have boasted the largest point differential of the postseason so far, their sweep of the Philadelphia 76ers have them entering the conference finals nine days removed from game time action. The team will have to shake off some rust while also looking to reintegrate its two-way star in OG Anunoby, who missed the back half of the 76ers series with a hamstring strain.</p>
        <p>On the other hand, the Cavaliers are riding into Game 1 in full stride, having survived another game seven to take down the No.1 seed, while also winning four of their last five games. While the Knicks are their toughest challenge yet, the Cavs have the Big 4 of Donovan Mitchell, James Harden, Evan Mobley, and Jarrett Allen to match their opponent’s star talent. The team is battle tested after two hard fought series, and has posted the fourth highest offensive rating in the postseason thus far, but inconsistency plagues The Land.</p>
        <p>Harden has been incredibly erratic, as while his heroics in overtime of Game 3 against the Pistons saved the season, he has also been a turnover machine, having five games with more turnovers than field goals made. Combine that with Mobley’s unreliable offensive game, streaky shooting form Max Strus, and a defense that ranks 12th of the 16 teams in the postseason and the Cavs look vulnerable entering the Eastern Conference Finals.</p>
        <p>Ultimately, in the battle between a Cavaliers team trying to make its first Finals appearance without Lebron and a Knicks team hungry to avenge the shortcomings of last season, I have the Knicks comfortably winning in six games.</p>
        <p>The Knicks have been the better team so far this postseason, they have the best player in the series in Brunson, they have strong point of attack defenders in Anunoby and Mikal Bridges to throw at the Cavs guard tandem, while the Cavs lack anyone to slow down Brunson one-on-one and their inconsistencies on offense will be exploited by the hounding Knicks defense. I think this series goes to six because the Cavs have strong defensive bigs in Allen and last season’s DPOY in Mobley, who can make things hard for Towns, which is only made worse by the uncertainty of what Anunby’s production will look like post-injury.</p>
        <p>Ultimately, this series feels like the Knicks’ to lose and last season’s heart-crushing loss to the Pacers should fuel them to finally make it over the hump and to the NBA Finals.</p> 
      `
    }
  
];

// ============================================================
// EVERYTHING BELOW THIS LINE RUNS THE SITE.
// DO NOT EDIT UNLESS YOU KNOW WHAT YOU ARE DOING.
// ============================================================

let currentArticle = null;

// Stores active charts so they can be cleaned up when navigating.
let articleChartInstances = [];
let articleRenderVersion = 0;
let chartJsPromise = null;

// Load Chart.js once, only when an article needs a chart.
function loadChartJs() {
  if (window.Chart) return Promise.resolve();

  if (!chartJsPromise) {
    chartJsPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/chart.js";
      script.onload = resolve;
      script.onerror = () => {
        chartJsPromise = null;
        reject(new Error("Could not load Chart.js"));
      };
      document.head.appendChild(script);
    });
  }

  return chartJsPromise;
}

// Draw charts belonging to the currently opened article.
async function renderArticleCharts(version) {
  const chartConfigs = currentArticle?.charts || [];

  if (!chartConfigs.length) return;

  try {
    await loadChartJs();

    // Prevent an older article from rendering charts after navigation.
    if (version !== articleRenderVersion) return;

    chartConfigs.forEach(config => {
      const canvas = document.getElementById("itg-chart-" + config.id);
      if (!canvas) return;

    
  const chart = createITGResponsiveChart(canvas, {
  type: config.type || "bar",
  data: config.data,
  plugins: config.plugins || [],
  options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              position: "bottom",
              labels: {
                usePointStyle: true,
                padding: 18
              }
            },
            tooltip: {
              enabled: true
            },
            ...config.options?.plugins
          },
          ...config.options
        }
      });

      articleChartInstances.push(chart);
    });
  } catch (error) {
    console.error("Chart rendering error:", error);
  }
}

// Keep the editorial categories and reading-time treatment consistent.
function categoryName(tag) {
  const key = String(tag || '').trim().toLowerCase();
  return key === 'deep dive' ? 'Deep Dive' : key === 'analysis' ? 'Analysis' : 'News';
}

function categoryKey(tag) {
  return categoryName(tag).toLowerCase().replace(/ /g, '-');
}

const readingTimeCache = new WeakMap();

function readingTime(article) {
  if (readingTimeCache.has(article)) return readingTimeCache.get(article);
  const template = document.createElement('template');
  template.innerHTML = article.content || article.excerpt || '';
  // Count the written story, not the labels and numbers in its data graphics.
  template.content.querySelectorAll('script, style, canvas').forEach(node => {
    if (node.tagName === 'CANVAS') {
      const graphic = node.closest('[data-chart]') || node.parentElement?.parentElement?.parentElement;
      (graphic || node).remove();
    } else {
      node.remove();
    }
  });
  const plainText = template.content.textContent || '';
  const words = plainText.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) || [];
  const label = Math.max(1, Math.ceil(words.length / 220)) + ' min read';
  readingTimeCache.set(article, label);
  return label;
}

function escapeCardText(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

// A thin line tucked under the navigation, visible only while reading.
function updateReadingProgress() {
  const track = document.getElementById('itg-reading-progress');
  if (!track) return;

  const articlePage = document.getElementById('page-article');
  const body = document.getElementById('article-body');
  const active = !!(body && articlePage?.classList.contains('active'));
  track.hidden = !active;
  if (!active) {
    track.style.setProperty('--reading-progress', '0');
    return;
  }

  const rect = body.getBoundingClientRect();
  const navBottom = document.querySelector('nav')?.getBoundingClientRect().bottom || 64;
  const distance = rect.height - (window.innerHeight - navBottom);
  const progress = distance > 0
    ? Math.max(0, Math.min(1, (navBottom - rect.top) / distance))
    : (rect.bottom <= window.innerHeight ? 1 : 0);
  track.style.setProperty('--reading-progress', String(progress));
}

let readingProgressFrame = 0;
function scheduleReadingProgress() {
  if (readingProgressFrame) return;
  readingProgressFrame = requestAnimationFrame(() => {
    readingProgressFrame = 0;
    updateReadingProgress();
  });
}

function setupReadingProgress() {
  const nav = document.querySelector('nav');
  if (!nav) return;
  const track = document.createElement('div');
  track.id = 'itg-reading-progress';
  track.className = 'itg-reading-progress';
  track.hidden = true;
  track.setAttribute('aria-hidden', 'true');
  nav.appendChild(track);
  window.addEventListener('scroll', scheduleReadingProgress, { passive: true });
  window.addEventListener('resize', scheduleReadingProgress);
  const body = document.getElementById('article-body');
  if (body && typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(scheduleReadingProgress);
    observer.observe(body);
  }
}

// Read next: favor stories about the same subjects, then the same category,
// with the newest stories first when two have an equal relevance score.
function relatedArticles(article) {
  const common = new Set([
    'the', 'and', 'for', 'with', 'from', 'that', 'this', 'have', 'has', 'are',
    'was', 'were', 'their', 'they', 'knicks', 'new', 'york', 'nba', 'season',
    'team', 'teams', 'league', 'game', 'games', 'what', 'where', 'which',
    'how', 'why', 'who', 'will', 'can', 'could', 'would', 'into', 'more',
    'than', 'your', 'most', 'just', 'back', 'win', 'wins', 'over', 'out',
    '2026', '2027'
  ]);
  function terms(story) {
    return new Set((story.title + ' ' + story.excerpt).toLowerCase()
      .match(/[\p{L}\p{N}]+/gu)?.filter(word => word.length > 2 && !common.has(word)) || []);
  }
  const own = terms(article);
  return articles.filter(other => other !== article).map(other => {
    const shared = [...terms(other)].filter(word => own.has(word)).length;
    const score = shared * 3 + (categoryName(other.tag) === categoryName(article.tag) ? 2 : 0);
    return { article: other, score };
  }).sort((a, b) => b.score - a.score || new Date(b.article.date) - new Date(a.article.date))
    .slice(0, 3).map(item => item.article);
}

function renderRelatedArticles(article) {
  const body = document.getElementById('article-body');
  if (!body) return;
  let section = document.getElementById('itg-related-stories');
  if (!section) {
    section = document.createElement('section');
    section.id = 'itg-related-stories';
    section.className = 'itg-related-stories';
    section.setAttribute('aria-labelledby', 'itg-related-heading');
    section.innerHTML = '<h2 id="itg-related-heading">Keep Reading</h2><div id="itg-related-articles"></div>';
    body.insertAdjacentElement('afterend', section);
  }
  const related = relatedArticles(article);
  section.hidden = !related.length;
  if (related.length) renderArticles(related, 'itg-related-articles');
}

function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.getElementById('nav-' + name).classList.add('active');
  updateReadingProgress();
  window.scrollTo(0, 0);
}

function articleSlug(article) {
  return article.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function openArticle(index, updateUrl = true) {
  currentArticle = articles[index];

  if (!currentArticle) return;

  const page = document.getElementById("page-article");

  const articleTag = document.getElementById("article-tag");
  articleTag.textContent = categoryName(currentArticle.tag);
  articleTag.dataset.category = categoryKey(currentArticle.tag);
  document.getElementById("article-title").textContent =
    currentArticle.title;
  document.getElementById("article-meta").textContent =
    currentArticle.date + " · " + currentArticle.author + " · " + readingTime(currentArticle);
// Clean up charts from the previously opened article.
articleChartInstances.forEach(chart => chart.destroy());
articleChartInstances = [];

// Insert the new article content.
document.getElementById("article-body").innerHTML =
  currentArticle.content || "<p>" + currentArticle.excerpt + "</p>";

  // Automatically style paragraphs that end in a colon as section headings.
document.querySelectorAll("#article-body p").forEach(paragraph => {
  if (paragraph.textContent.trim().endsWith(":")) {
    paragraph.classList.add("article-section-heading");
  }
});

// Render any charts included in this article.
const renderVersion = ++articleRenderVersion;
renderArticleCharts(renderVersion);

  document.querySelectorAll(".page").forEach(p =>
    p.classList.remove("active")
  );
  document.querySelectorAll(".nav-links a").forEach(a =>
    a.classList.remove("active")
  );

  renderRelatedArticles(currentArticle);
  page.classList.add("active");
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  updateReadingProgress();
  scheduleReadingProgress();

  if (updateUrl) {
    window.location.hash = "article/" + articleSlug(currentArticle);
  }
}


function renderArticles(list, containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;

  if (!list.length) {
    el.innerHTML = '<div class="empty-state">No stories yet. Check back soon.</div>';
    return;
  }

  const isHome = containerId === 'home-articles';
  const isRelated = containerId === 'itg-related-articles';
  const ordered = isHome
    ? [...list].sort((a, b) => new Date(b.date) - new Date(a.date))
    : list;

  el.innerHTML = '<div class="articles-grid">' + ordered.map((a, i) => {
    const featured = isHome && i === 0;
    return `
    <a class="article-card${featured ? ' itg-featured-story' : ''}" href="#article/${articleSlug(a)}"
       onclick="if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) { event.preventDefault(); openArticle(${articles.indexOf(a)}); }">

      <div class="article-img">
        ${a.image
          ? `<img src="${escapeCardText(a.image)}" alt="${escapeCardText(a.title)}" loading="${featured ? 'eager' : 'lazy'}">`
          : 'Inside the Garden'}
      </div>

      <div class="article-body">
        <span class="article-tag" data-category="${categoryKey(a.tag)}">${categoryName(a.tag)}</span>
        <h3>${escapeCardText(a.title)}</h3>
        ${isRelated ? '' : `<p>${escapeCardText(a.excerpt)}</p>`}
        <div class="article-meta">
          <span>${escapeCardText(a.date)}</span>
          ${isRelated ? '' : `<span class="itg-meta-part">${escapeCardText(a.author)}</span>`}
          <span class="itg-meta-part itg-read-time">${readingTime(a)}</span>
        </div>
      </div>

    </a>`;
  }).join('') + '</div>';
}

// Initial render
setupReadingProgress();
renderArticles(articles, 'home-articles');
renderArticles(articles, 'news-articles');

function handleArticleHash() {
  const match = window.location.hash.match(/^#article\/(.+)$/);

  if (!match) return;

  const index = articles.findIndex(
    article => articleSlug(article) === match[1]
  );

  if (index !== -1 &&
      !(currentArticle === articles[index] && document.getElementById('page-article')?.classList.contains('active'))) {
    openArticle(index, false);
  }
}

window.addEventListener("hashchange", handleArticleHash);
handleArticleHash();

/* Responsive KAT charts */

function createITGResponsiveChart(target, config) {
    const canvas = target.canvas || target;
    const id = canvas.id;

    const supportedCharts = [
        "itg-chart-kat-double-doubles",
        "itg-chart-kat-career-bpm",
        "itg-chart-kat-salary-bpm"
    ];

    if (!supportedCharts.includes(id)) {
        return new window.Chart(target, config);
    }

    const frame = canvas.parentElement;

    let compact =
        (frame.clientWidth || window.innerWidth) < 620;

    let pendingResize = 0;

    function copyOptions(value) {
        if (Array.isArray(value)) {
            return value.map(copyOptions);
        }

        if (value && typeof value === "object") {
            return Object.fromEntries(
                Object.entries(value).map(([key, val]) => [
                    key,
                    copyOptions(val)
                ])
            );
        }

        return value;
    }

    const originalOptions = copyOptions(config.options || {});

    frame.classList.toggle("itg-chart-compact", compact);

    function getOptions(isCompact) {
        const options = copyOptions(originalOptions);

        options.responsive = true;
        options.maintainAspectRatio = false;
        options.onResize = handleResize;

        if (!isCompact) {
            return options;
        }

        options.interaction = {
            mode: "nearest",
            intersect: false
        };

        /* DOUBLE-DOUBLE LEADERS */

        if (id === "itg-chart-kat-double-doubles") {
            options.indexAxis = "y";

            options.scales = {
                x: {
                    type: "linear",
                    beginAtZero: true,
                    max: 32,

                    ticks: {
                        stepSize: 8,
                        color: "#625E54",
                        font: {
                            family: "Georgia",
                            size: 11
                        }
                    },

                    grid: {
                        color: "#DAD4C9"
                    }
                },

                y: {
                    type: "category",

                    grid: {
                        display: false
                    },

                    ticks: {
                        autoSkip: false,
                        color: "#17365E",
                        font: {
                            family: "Georgia",
                            size: 11,
                            weight: "bold"
                        }
                    }
                }
            };
        }

        /* CAREER BPM */

        if (id === "itg-chart-kat-career-bpm") {
            options.layout = {
                padding: {
                    top: 14,
                    right: 8,
                    left: 0
                }
            };

            options.scales.x.ticks = {
                autoSkip: true,
                maxTicksLimit: 6,
                maxRotation: 0,
                minRotation: 0,
                color: "#17365E",

                font: {
                    family: "Georgia",
                    size: 10
                }
            };

            options.scales.y.title.text = "BPM";
            options.scales.y.ticks.font.size = 10;
        }

        /* SALARY VS. BPM */

        if (id === "itg-chart-kat-salary-bpm") {
            options.scales.x.title.text = "CONTRACT AAV ($M)";
            options.scales.x.title.font.size = 11;

            options.scales.x.ticks = {
                ...options.scales.x.ticks,
                stepSize: 10,
                maxTicksLimit: 5,
                font: {
                    family: "Georgia",
                    size: 10
                }
            };

            options.scales.y.title.text = "BPM";
            options.scales.y.title.font.size = 11;

            options.scales.y.ticks = {
                ...options.scales.y.ticks,
                stepSize: 4,
                font: {
                    family: "Georgia",
                    size: 10
                }
            };

            options.plugins.tooltip.callbacks = {
                title: items => {
                    const p = items[0].raw;

                    return ["Towns", "Jokić"].includes(p.name)
                        ? "Towns / Jokić"
                        : p.name + " (" + p.team + ")";
                },

                label: ctx => {
                    const p = ctx.raw;

                    if (["Towns", "Jokić"].includes(p.name)) {
                        return [
                            "Towns: $55.0M | 6.8 BPM",
                            "Jokić: $55.2M | 6.9 BPM"
                        ];
                    }

                    return [
                        "AAV: $" + p.x.toFixed(1) + "M",
                        "BPM: " + p.y.toFixed(1)
                    ];
                }
            };
        }

        return options;
    }

    function handleResize(chart, size) {
        if (!size.width) return;

        cancelAnimationFrame(pendingResize);

        pendingResize = requestAnimationFrame(() => {
            if (!chart.canvas) return;

            const nextCompact = frame.clientWidth < 620;

            if (nextCompact === compact) return;

            compact = nextCompact;

            frame.classList.toggle(
                "itg-chart-compact",
                compact
            );

            chart.options = getOptions(compact);
            chart.update("none");
        });
    }

    function drawCompactLabels(chart) {
        const ctx = chart.ctx;
        const meta = chart.getDatasetMeta(0);
        const data = chart.data.datasets[0].data;

        ctx.save();

        /* DOUBLE-DOUBLE NUMBERS */

        if (id === "itg-chart-kat-double-doubles") {
            const numberColors = [
                "#FFFFFF",
                "#002D62",
                "#FF6378",
                "#FFFFFF",
                "#FDB927",
                "#D6D6D8",
                "#FF6378",
                "#F9A01B",
                "#FEC524",
                "#C4CED4",
                "#17365E"
            ];

            meta.data.forEach((bar, i) => {
                ctx.font = "bold 13px Georgia";
                ctx.fillStyle = numberColors[i];
                ctx.textAlign = "right";
                ctx.textBaseline = "middle";

                ctx.fillText(
                    data[i],
                    bar.x - 7,
                    bar.y
                );
            });
        }

        /* CAREER BPM LABELS */

        if (id === "itg-chart-kat-career-bpm") {
            const highlighted = [2, 4, 6, 9, 11];

            meta.data.forEach((point, i) => {
                if (!highlighted.includes(i)) return;

                ctx.font = "bold 11px Georgia";

                ctx.fillStyle = i >= 9
                    ? "#D96620"
                    : "#17365E";

                ctx.textAlign = "center";
                ctx.textBaseline = "bottom";

                ctx.fillText(
                    data[i].toFixed(1),
                    Math.max(
                        14,
                        Math.min(chart.width - 14, point.x)
                    ),
                    point.y - 12
                );
            });
        }

        /* SALARY VS. BPM LABELS */

        if (id === "itg-chart-kat-salary-bpm") {
            meta.data.forEach((point, i) => {
                const p = data[i];

                if (p.name === "Towns") {
                    ctx.beginPath();
                    ctx.arc(
                        point.x,
                        point.y,
                        10,
                        0,
                        Math.PI * 2
                    );

                    ctx.strokeStyle = "#F58426";
                    ctx.lineWidth = 2;
                    ctx.stroke();

                    ctx.font = "bold 12px Georgia";
                    ctx.fillStyle = "#B95312";
                    ctx.textAlign = "center";
                    ctx.textBaseline = "bottom";

                    ctx.fillText(
                        "Towns · 6.8",
                        point.x,
                        point.y - 15
                    );
                }

                if (p.name === "Curry") {
                    ctx.font = "11px Georgia";
                    ctx.fillStyle = "#17365E";
                    ctx.textAlign = "center";
                    ctx.textBaseline = "bottom";

                    ctx.fillText(
                        "Curry",
                        point.x,
                        point.y - 10
                    );
                }
            });
        }

        ctx.restore();
    }

    const labelPluginIds = [
        "kat-double-double-labels",
        "kat-bpm-labels",
        "kat-salary-labels"
    ];

    const responsivePlugins = (config.plugins || []).map(plugin => {
        if (!labelPluginIds.includes(plugin.id)) {
            return plugin;
        }

        return {
            ...plugin,

            afterDatasetsDraw(chart, ...args) {
                if (compact) {
                    drawCompactLabels(chart);
                } else {
                    plugin.afterDatasetsDraw(chart, ...args);
                }
            }
        };
    });

    return new window.Chart(target, {
        ...config,
        options: getOptions(compact),
        plugins: responsivePlugins
    });
}

// CATEGORY NAVIGATION

(function () {
    const newsLink = document.getElementById("nav-news");
    if (!newsLink) return;

    const originalShowPage = showPage;
    const heading = document.querySelector("#page-news .page-hero h1");
    const originalHeading = heading?.textContent || "All Articles";

    const categories = {
        "news": "News",
        "analysis": "Analysis",
        "deep-dive": "Deep Dive"
    };

    function openCategory(category) {
        originalShowPage("news");

        renderArticles(
            articles.filter(a => categoryKey(a.tag) === category),
            "news-articles"
        );

        if (heading) heading.textContent = categories[category];

        document.querySelectorAll(".nav-links a").forEach(a => {
            a.classList.remove("active");
        });

        document.getElementById("nav-" + category)?.classList.add("active");
    }

    showPage = function (name) {
        originalShowPage(name);

        if (name === "news") {
            renderArticles(articles, "news-articles");
            if (heading) heading.textContent = originalHeading;
            newsLink.classList.remove("active");
        }

        if (window.location.hash.startsWith("#category/")) {
            history.replaceState(null, "", location.pathname + location.search);
        }
    };

    function configureLink(link, category) {
        link.id = "nav-" + category;
        link.textContent = categories[category];
        link.href = "#category/" + category;
        link.removeAttribute("onclick");

        link.onclick = function (event) {
            event.preventDefault();
            window.location.hash = "category/" + category;
            openCategory(category);
        };
    }

    configureLink(newsLink, "news");

    let previous = newsLink.closest("li") || newsLink;

    ["analysis", "deep-dive"].forEach(category => {
        const link = document.createElement("a");
        configureLink(link, category);

        let item = link;

        if (previous.tagName === "LI") {
            item = document.createElement("li");
            item.appendChild(link);
        }

        previous.after(item);
        previous = item;
    });

    function handleCategoryHash() {
        const category = window.location.hash.replace("#category/", "");

        if (categories[category]) {
            openCategory(category);
        }
    }

    window.addEventListener("hashchange", handleCategoryHash);
    handleCategoryHash();
})();
