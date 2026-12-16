<script>
	import arrowDown from 'iconoir/icons/arrow-down.svg?url';
	import arrowLeft from 'iconoir/icons/arrow-left.svg?url';
	import arrowRight from 'iconoir/icons/arrow-right.svg?url';
	import arrowUp from 'iconoir/icons/arrow-up.svg?url';
	import arrowUpRight from 'iconoir/icons/arrow-up-right.svg?url';
	import check from 'iconoir/icons/check.svg?url';
	import code from 'iconoir/icons/code.svg?url';
	import download from 'iconoir/icons/download.svg?url';
	import github from 'iconoir/icons/github.svg?url';
	import linkedin from 'iconoir/icons/linkedin.svg?url';
	import mail from 'iconoir/icons/mail.svg?url';
	import pin from 'iconoir/icons/pin.svg?url';
	import plus from 'iconoir/icons/plus.svg?url';
	import send from 'iconoir/icons/send.svg?url';
	import terminal from 'iconoir/icons/terminal.svg?url';
	import warningTriangle from 'iconoir/icons/warning-triangle.svg?url';

	let { name } = $props();
	const icons = { arrowDown, arrowLeft, arrowRight, arrowUp, arrowUpRight, check, code, download, github, linkedin, mail, pin, plus, send, terminal, warningTriangle };
</script>

<span class="icon" style:--icon={`url("${icons[name]}")`} aria-hidden="true"></span>

<style>
	.icon {
		display: inline-block;
		flex: 0 0 auto;
		width: 1.15em;
		height: 1.15em;
		background: currentColor;
		mask: var(--icon) center / contain no-repeat;
	}
</style>
