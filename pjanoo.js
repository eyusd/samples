samples('github:eyusd/samples')
setGainCurve(x => Math.pow(x, 2))
setCpm(126/4)


const pattern = "[x ~]!4 x [~ x] [~ x@2 ~]@2"

$_:  n("[x -]!2").s("bassdrum").duck("3:4").duckattack(.1)
$_:  n("[- x]!2").early(1/64).s("snaredrum:0").duck("3:4")._scope()
$_:  n("[- x]!2").s("snaredrum:1").gain(0.7)
$_:  s("hihat")._scope()




$:  arrange(
      [51/16, "{3 4 [6|6|6|7]}%16"],
      [4/16, "{3 4 9 10}%16"],
      [9/16, "{3 4 <6 9>}%16"]
    ).add(7).n().scale("g:minor")
    .s("[saw, square]")
    .lpf(500).lpd(.1).lpa(.001).lpenv(2.5).room(1)
    .gain(slider(0, 0, .7))
    ._pianoroll()


$_:  n(
      "9 8 7@2".add("[0, -2 -3]").struct(pattern)
    ).scale("g:minor")
    .s("piano").rel(.5)
    .delay(.4).room(.6)
    //.delay(".8:.25:.95")
    .gain(slider(1,0,1)).o(2)
    .pianoroll()

$_:  n(
      "9 8 7@2".add("[0, -2 -3]").struct(pattern)
    ).scale("g:minor")
    .s("gm_string_ensemble_1:1").rel(.2).room(.7)
    .gain(slider(1, 0, 1)).o(2)

$_:  n(
      "<<[7 6] [3 4]> [5 -1]> <5 <3 0>>".add("[0, -7]").sub(7).struct(pattern)
    ).scale("g:minor")
    .s("[piano, gm_string_ensemble_2:0]").clip(.7).rel(.5)
    .gain(slider(1, 0, 1)).o(3)
    .pianoroll()

$_:  n(
      "<<[7 6] [3 4]> [5 -1]> <5 <3 0>>".sub(14).struct(pattern).rel(.2)
    ).scale("g:minor")
    .s("supersaw").det(.3)
    .fm(time.mod("<1 _ _ 2>"))
    .lpf("300:2").lpa(.03).lpr(.2).lpenv("1").dist("2.5:.8")
    .gain(slider(0.753,0,1)).o(3)
    ._scope()

$_:  s("pulse").o(4).seg(16).dec(.1).fm(time).fmh(time)
